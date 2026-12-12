-- Deleting a group removes its expenses, but the expense triggers refused: an expense
-- that involves someone who left (or a settlement lock) blocked the cascade, so admins
-- got "X left the group, so this expense can no longer be changed" and could not delete.
-- delete_group now sets a transaction-local flag that the triggers honour.

create or replace function public.reject_locked_expense()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  lock_d date;
  former text;
begin
  if tg_op = 'DELETE' and current_setting('hissa.deleting_group', true) = 'on' then
    return old;
  end if;

  if tg_op <> 'DELETE' and new.expense_date > current_date + 1 then
    raise exception 'Expenses cannot be dated in the future';
  end if;

  if tg_op <> 'INSERT' then
    former := public.expense_former_member(old.id, old.group_id);
    if former is not null then
      raise exception '% left the group, so this expense can no longer be changed', former;
    end if;
  end if;

  lock_d := public.group_lock_date(coalesce(old.group_id, new.group_id));
  if lock_d is null then
    return case when tg_op = 'DELETE' then old else new end;
  end if;

  if tg_op = 'INSERT' then
    if new.expense_date < lock_d then
      raise exception 'Expenses before % are locked by a settlement', to_char(lock_d, 'DD Mon YYYY');
    end if;
    return new;
  end if;

  if public.expense_is_locked(old.group_id, old.expense_date, old.created_at) then
    raise exception 'Expenses on or before % are locked by a settlement', to_char(lock_d, 'DD Mon YYYY');
  end if;
  if tg_op = 'UPDATE' and new.expense_date < lock_d then
    raise exception 'Expenses before % are locked by a settlement', to_char(lock_d, 'DD Mon YYYY');
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end;
$$;

create or replace function public.reject_locked_share()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  exp public.expenses%rowtype;
  eid uuid;
begin
  if tg_op = 'DELETE' and current_setting('hissa.deleting_group', true) = 'on' then
    return old;
  end if;
  eid := coalesce(new.expense_id, old.expense_id);
  select * into exp from public.expenses where id = eid;
  if not found then
    return coalesce(new, old);
  end if;
  if public.expense_is_locked(exp.group_id, exp.expense_date, exp.created_at) then
    raise exception 'Expenses on or before % are locked by a settlement',
      to_char(public.group_lock_date(exp.group_id), 'DD Mon YYYY');
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create or replace function public.delete_group(p_group_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_group_admin(p_group_id) then
    raise exception 'Only a group admin can do that';
  end if;
  perform set_config('hissa.deleting_group', 'on', true);
  delete from public.groups where id = p_group_id;
end;
$$;

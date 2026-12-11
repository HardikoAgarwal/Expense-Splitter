-- Open registration. Anyone can create an account, so every profile counts as allowed
-- to sign in. Only `disabled` (set by an admin) blocks access now.
alter table public.profiles alter column invited set default true;
update public.profiles set invited = true where invited = false;

-- KUAFOR NOIR initial business + editable starter services.
-- Run schema.sql first, then booking.sql, then this file in Supabase SQL Editor.
insert into public.businesses (name,slug,timezone,opening_hours,is_published)
values ('KUAFOR NOIR','kuafor-noir','Europe/Istanbul',
  '{"1":"09:00-19:00","2":"09:00-19:00","3":"09:00-19:00","4":"09:00-19:00","5":"09:00-19:00","6":"09:00-19:00","7":"closed"}'::jsonb,
  true)
on conflict (slug) do update set name=excluded.name, timezone=excluded.timezone;

insert into public.services (business_id,name,price,duration_minutes,is_active)
select b.id, s.name, s.price, s.duration_minutes, true
from public.businesses b
cross join (values
 ('Kesim & Şekillendirme',650::numeric,60),
 ('Renk Tasarımı',2000::numeric,180),
 ('Fön & Styling',450::numeric,45),
 ('Saç Bakımı',900::numeric,60)
) as s(name,price,duration_minutes)
where b.slug='kuafor-noir'
  and not exists (select 1 from public.services existing where existing.business_id=b.id and existing.name=s.name);

-- After creating the salon owner's account in Supabase Authentication, grant access:
-- insert into public.business_members (business_id,user_id,role)
-- select id, 'OWNER_AUTH_USER_UUID'::uuid, 'owner'
-- from public.businesses where slug='kuafor-noir';

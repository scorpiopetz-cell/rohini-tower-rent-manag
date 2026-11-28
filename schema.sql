create table public.tenants (id uuid primary key default gen_random_uuid(), floor int not null check (floor between 1 and 4), unit_name text not null, unit_type text not null, tenant_name text not null, start_date date, monthly_rent numeric(12,2) not null check(monthly_rent >= 0), due_month date not null, created_at timestamptz default now());
create table public.payments (id uuid primary key default gen_random_uuid(), tenant_id uuid not null references public.tenants(id) on delete cascade, rent_month date not null, paid_on date not null, amount numeric(12,2) not null, created_at timestamptz default now());
alter table public.tenants enable row level security;
alter table public.payments enable row level security;
create policy "signed_in_tenant_access" on public.tenants for all to authenticated using (true) with check (true);
create policy "signed_in_payment_access" on public.payments for all to authenticated using (true) with check (true);

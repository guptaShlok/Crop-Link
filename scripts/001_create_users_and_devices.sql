-- Create profiles table for user management
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  company_name text,
  full_name text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create devices table for IoT device management
create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_id text not null unique,
  device_name text not null,
  location text,
  hardware_type text,
  protocol_version text default 'v1',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create sensor_readings table for historical data
create table if not exists public.sensor_readings (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references public.devices(id) on delete cascade,
  sensor_key text not null,
  sensor_value numeric not null,
  sensor_unit text,
  rssi integer,
  snr numeric,
  spreading_factor integer,
  time_on_air numeric,
  created_at timestamp with time zone default now()
);

-- Create thresholds table for alert configuration
create table if not exists public.sensor_thresholds (
  id uuid primary key default gen_random_uuid(),
  device_id uuid not null references public.devices(id) on delete cascade,
  sensor_key text not null,
  min_value numeric not null,
  max_value numeric not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  unique(device_id, sensor_key)
);

-- Enable RLS on all tables
alter table public.profiles enable row level security;
alter table public.devices enable row level security;
alter table public.sensor_readings enable row level security;
alter table public.sensor_thresholds enable row level security;

-- Profiles RLS policies
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- Devices RLS policies
create policy "devices_select_own"
  on public.devices for select
  using (auth.uid() = user_id);

create policy "devices_insert_own"
  on public.devices for insert
  with check (auth.uid() = user_id);

create policy "devices_update_own"
  on public.devices for update
  using (auth.uid() = user_id);

create policy "devices_delete_own"
  on public.devices for delete
  using (auth.uid() = user_id);

-- Sensor readings RLS policies
create policy "readings_select_own"
  on public.sensor_readings for select
  using (
    exists (
      select 1 from public.devices
      where public.devices.id = public.sensor_readings.device_id
      and public.devices.user_id = auth.uid()
    )
  );

create policy "readings_insert_own"
  on public.sensor_readings for insert
  with check (
    exists (
      select 1 from public.devices
      where public.devices.id = public.sensor_readings.device_id
      and public.devices.user_id = auth.uid()
    )
  );

-- Thresholds RLS policies
create policy "thresholds_select_own"
  on public.sensor_thresholds for select
  using (
    exists (
      select 1 from public.devices
      where public.devices.id = public.sensor_thresholds.device_id
      and public.devices.user_id = auth.uid()
    )
  );

create policy "thresholds_insert_own"
  on public.sensor_thresholds for insert
  with check (
    exists (
      select 1 from public.devices
      where public.devices.id = public.sensor_thresholds.device_id
      and public.devices.user_id = auth.uid()
    )
  );

create policy "thresholds_update_own"
  on public.sensor_thresholds for update
  using (
    exists (
      select 1 from public.devices
      where public.devices.id = public.sensor_thresholds.device_id
      and public.devices.user_id = auth.uid()
    )
  );

create policy "thresholds_delete_own"
  on public.sensor_thresholds for delete
  using (
    exists (
      select 1 from public.devices
      where public.devices.id = public.sensor_thresholds.device_id
      and public.devices.user_id = auth.uid()
    )
  );


-- DBR CHERNIHIV RP
-- Initial database structure

create extension if not exists pgcrypto;

-- Employee profiles
create table if not exists public.profiles (
    id uuid primary key default gen_random_uuid(),

    telegram_id bigint unique not null,
    telegram_username text,

    display_name text not null,
    avatar_url text,

    role text not null default 'CANDIDATE'
        check (
            role in (
                'OWNER',
                'ADMIN',
                'LEADERSHIP',
                'EMPLOYEE',
                'CANDIDATE'
            )
        ),

    rank_name text,
    is_active boolean not null default false,

    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

-- Registration applications
create table if not exists public.applications (
    id uuid primary key default gen_random_uuid(),

    telegram_id bigint not null,
    telegram_username text,

    character_name text not null,
    age integer not null check (age >= 1 and age <= 100),

    experience text not null,
    reason text not null,

    status text not null default 'PENDING'
        check (
            status in (
                'PENDING',
                'APPROVED',
                'REJECTED',
                'NEEDS_INFO'
            )
        ),

    reviewed_by uuid references public.profiles(id),
    reviewed_at timestamptz,
    created_at timestamptz not null default now()
);

-- Portal news
create table if not exists public.news (
    id uuid primary key default gen_random_uuid(),

    title text not null,
    content text not null,

    author_id uuid references public.profiles(id),
    created_at timestamptz not null default now()
);

-- Portal documents
create table if not exists public.documents (
    id uuid primary key default gen_random_uuid(),

    title text not null,
    category text not null
        check (
            category in (
                'CONSTITUTION',
                'STATUTE',
                'CODE',
                'RULES'
            )
        ),

    content text not null,
    updated_by uuid references public.profiles(id),
    updated_at timestamptz not null default now()
);

-- Enable row-level security
alter table public.profiles enable row level security;
alter table public.applications enable row level security;
alter table public.news enable row level security;
alter table public.documents enable row level security;

-- No direct public access.
-- The backend will access these tables using
-- the private service-role key.

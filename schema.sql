-- ============================================================
-- tb_encuesta_musica — script para Supabase (SQL Editor)
-- ============================================================

create table if not exists tb_encuesta_musica (
  id bigint generated always as identity primary key,
  grupo integer not null,
  edad integer not null,
  sexo text not null check (sexo in ('M', 'F')),
  nombre text not null,
  generodemusica text not null,
  cantante text,
  matricula bigint not null unique
);

-- Habilita Row Level Security (requisito de Supabase para exponer la tabla vía API)
alter table tb_encuesta_musica enable row level security;

-- Permite lectura pública (anon key) para que el dashboard pueda consultar vía la API REST/PostgREST
create policy "Permitir lectura publica"
  on tb_encuesta_musica
  for select
  to anon
  using (true);

-- ============================================================
-- Datos
-- ============================================================
insert into tb_encuesta_musica
(grupo, edad, sexo, nombre, generodemusica, cantante, matricula)
values
(231, 19, 'M', 'JESUS DAMIAN BENITEZ', 'REGIONAL MEXICANO', 'MAXIMO GRADO', 2772076),
(231, 30, 'F', 'MARISOL MEDINA', 'POP', 'AYA NAKAMURA', 1143450),
(231, 19, 'M', 'FERNANDA OCHOA ARROYO', 'POP, REGGAETON', 'HARRY STYLES Y RAUW ALEJANDRO', 2105638),
(231, 21, 'F', 'DULCE NAYELI DE LA PAZ ROMERO', 'ROCK, CORRIDOS PROGRESIVOS', 'LANA DEL REY Y GERARDO ORTIZ', 2111860),
(231, 20, 'M', 'JOSHUA', 'RAP EN INGLES', 'CARTI', 2107173),
(231, 21, 'M', 'JULIAN', 'ELECTRONICA', 'MARSHMELLOW', 2111938),
(231, 19, 'F', 'ALEXANDRA LIZVET TOVAR VEGA', 'REGUETON', 'BAD BUNNY, GLORIA TREVI', 2107658),
(231, 22, 'M', 'DIEGO ORTEGA LOPEZ', 'POP', 'LUIS MIGUEL', 2101729),
(231, 20, 'M', 'ADAM', 'REGIONAL', 'TIGRES DEL NORTE', 1198531),
(231, 19, 'M', 'CRISTOFER FLORES ARELLANO', 'REGIONAL MEXICANO', 'GRUPO FRONTERA', 2108891),
(231, 19, 'F', 'PATRICIA URIBE CASTRO', 'CORIDOS TUMBADOS', 'COMANDER', 2111219),
(231, 20, 'M', 'JOSE DANIEL', 'REGIONAL MEXICANO', 'TIGRES DEL NORTE', 1197763),
(231, 21, 'F', 'GENESIS', 'CORRIDOS', 'ALFREDO OLIVAS', 2111288),
(231, 21, 'M', 'ULISES VALENZUELA OROPEZA', 'RAP', 'DRAKE', 2102114),
(231, 25, 'F', 'GABRIELA VAZQUEZ', 'POP', 'TAYLOR SWIFT', 1176068),
(231, 23, 'F', 'TANIA MONSERRAT A. M.', 'ROCK ALTERNATIVO', 'MANESKIN', 2111836);

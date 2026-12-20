CREATE TYPE "state" AS ENUM('ACCEPTED', 'REJECTED', 'PENDING');--> statement-breakpoint
CREATE TYPE "type" AS ENUM('WORK_START', 'WORK_END', 'BREAK_START', 'BREAK_END', 'PERMISSION_START', 'PERMISSION_END');--> statement-breakpoint
CREATE TABLE "calendar" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "calendar_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL,
	"calendar_type_id" integer NOT NULL,
	"start" timestamp with time zone NOT NULL,
	"end" timestamp with time zone NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "calendarType" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "calendarType_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"workplace_id" integer,
	"name" varchar(100) NOT NULL,
	"for_request" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "group" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "group_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"color" varchar DEFAULT '#3E87FF',
	"icon" varchar,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "notification" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "notification_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user01_id" integer,
	"user02_id" integer,
	"user_request_id" integer,
	"notification_type" integer NOT NULL,
	"message" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "notificationType" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "notificationType_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permission" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "permission_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"description" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "recordType" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "recordType_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" "type"
);
--> statement-breakpoint
CREATE TABLE "refresToken" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "refresToken_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"session_id" integer NOT NULL,
	"token_has" varchar NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"revoked_at" timestamp with time zone,
	"replace_by_token_id" integer
);
--> statement-breakpoint
CREATE TABLE "rol" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "rol_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"nombre" varchar NOT NULL UNIQUE,
	"color" varchar,
	"icon" varchar,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "rolPermission" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "rolPermission_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"rol_id" integer NOT NULL UNIQUE,
	"permission_id" integer NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "session_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL,
	"user_agent" text,
	"ip_address" varchar,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_used_at" timestamp with time zone,
	"expires_at" timestamp with time zone NOT NULL,
	"revoked_at" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "terminal" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "terminal_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"workplace_id" integer NOT NULL,
	"id_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "user_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"email" varchar NOT NULL UNIQUE,
	"password" varchar NOT NULL,
	"weekly_hours" double precision,
	"max_extra_hours" double precision,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "userRecord" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "userRecord_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL,
	"record_type_id" integer NOT NULL,
	"start" timestamp with time zone,
	"end" timestamp with time zone,
	"is_active" boolean DEFAULT true,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "userRequest" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "userRequest_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_request_id" integer NOT NULL,
	"user_request_calendar_id" integer,
	"user_to_change_id" integer,
	"user_to_change_calendar_id" integer,
	"request_type_id" integer NOT NULL,
	"start" timestamp with time zone NOT NULL,
	"end" timestamp with time zone NOT NULL,
	"aditional_data" text,
	"state" "state" DEFAULT 'PENDING'::"state" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "userRol" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "userRol_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer NOT NULL UNIQUE,
	"rol_id" integer NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "userWorkplaceGroup" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "userWorkplaceGroup_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"user_id" integer UNIQUE,
	"workplace_group_id" integer UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workplace" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "workplace_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar NOT NULL,
	"color" varchar DEFAULT '#3E87FF',
	"icon" varchar,
	"restringed_area" jsonb,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workplaceGroup" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "workplaceGroup_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"workplace_id" integer UNIQUE,
	"group_id" integer UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "workplaceGroupRol" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "workplaceGroupRol_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"workplace_group" integer NOT NULL UNIQUE,
	"rol_id" integer NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone,
	"deleted_ad" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "calendar" ADD CONSTRAINT "calendar_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "calendar" ADD CONSTRAINT "calendar_calendar_type_id_calendarType_id_fkey" FOREIGN KEY ("calendar_type_id") REFERENCES "calendarType"("id");--> statement-breakpoint
ALTER TABLE "calendarType" ADD CONSTRAINT "calendarType_workplace_id_workplace_id_fkey" FOREIGN KEY ("workplace_id") REFERENCES "workplace"("id");--> statement-breakpoint
ALTER TABLE "notification" ADD CONSTRAINT "notification_user01_id_user_id_fkey" FOREIGN KEY ("user01_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "notification" ADD CONSTRAINT "notification_user02_id_user_id_fkey" FOREIGN KEY ("user02_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "notification" ADD CONSTRAINT "notification_user_request_id_userRequest_id_fkey" FOREIGN KEY ("user_request_id") REFERENCES "userRequest"("id");--> statement-breakpoint
ALTER TABLE "notification" ADD CONSTRAINT "notification_notification_type_notificationType_id_fkey" FOREIGN KEY ("notification_type") REFERENCES "notificationType"("id");--> statement-breakpoint
ALTER TABLE "refresToken" ADD CONSTRAINT "refresToken_session_id_session_id_fkey" FOREIGN KEY ("session_id") REFERENCES "session"("id");--> statement-breakpoint
ALTER TABLE "refresToken" ADD CONSTRAINT "refresToken_replace_by_token_id_refresToken_id_fkey" FOREIGN KEY ("replace_by_token_id") REFERENCES "refresToken"("id");--> statement-breakpoint
ALTER TABLE "rolPermission" ADD CONSTRAINT "rolPermission_rol_id_rol_id_fkey" FOREIGN KEY ("rol_id") REFERENCES "rol"("id");--> statement-breakpoint
ALTER TABLE "rolPermission" ADD CONSTRAINT "rolPermission_permission_id_rol_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "rol"("id");--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "terminal" ADD CONSTRAINT "terminal_workplace_id_workplace_id_fkey" FOREIGN KEY ("workplace_id") REFERENCES "workplace"("id");--> statement-breakpoint
ALTER TABLE "userRecord" ADD CONSTRAINT "userRecord_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "userRecord" ADD CONSTRAINT "userRecord_record_type_id_recordType_id_fkey" FOREIGN KEY ("record_type_id") REFERENCES "recordType"("id");--> statement-breakpoint
ALTER TABLE "userRequest" ADD CONSTRAINT "userRequest_user_request_id_user_id_fkey" FOREIGN KEY ("user_request_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "userRequest" ADD CONSTRAINT "userRequest_user_request_calendar_id_calendar_id_fkey" FOREIGN KEY ("user_request_calendar_id") REFERENCES "calendar"("id");--> statement-breakpoint
ALTER TABLE "userRequest" ADD CONSTRAINT "userRequest_user_to_change_id_user_id_fkey" FOREIGN KEY ("user_to_change_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "userRequest" ADD CONSTRAINT "userRequest_user_to_change_calendar_id_calendar_id_fkey" FOREIGN KEY ("user_to_change_calendar_id") REFERENCES "calendar"("id");--> statement-breakpoint
ALTER TABLE "userRequest" ADD CONSTRAINT "userRequest_request_type_id_calendarType_id_fkey" FOREIGN KEY ("request_type_id") REFERENCES "calendarType"("id");--> statement-breakpoint
ALTER TABLE "userRol" ADD CONSTRAINT "userRol_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "userRol" ADD CONSTRAINT "userRol_rol_id_rol_id_fkey" FOREIGN KEY ("rol_id") REFERENCES "rol"("id");--> statement-breakpoint
ALTER TABLE "userWorkplaceGroup" ADD CONSTRAINT "userWorkplaceGroup_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "userWorkplaceGroup" ADD CONSTRAINT "userWorkplaceGroup_workplace_group_id_workplaceGroup_id_fkey" FOREIGN KEY ("workplace_group_id") REFERENCES "workplaceGroup"("id");--> statement-breakpoint
ALTER TABLE "workplaceGroup" ADD CONSTRAINT "workplaceGroup_workplace_id_workplace_id_fkey" FOREIGN KEY ("workplace_id") REFERENCES "workplace"("id");--> statement-breakpoint
ALTER TABLE "workplaceGroup" ADD CONSTRAINT "workplaceGroup_group_id_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "group"("id");--> statement-breakpoint
ALTER TABLE "workplaceGroupRol" ADD CONSTRAINT "workplaceGroupRol_workplace_group_user_id_fkey" FOREIGN KEY ("workplace_group") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "workplaceGroupRol" ADD CONSTRAINT "workplaceGroupRol_rol_id_rol_id_fkey" FOREIGN KEY ("rol_id") REFERENCES "rol"("id");
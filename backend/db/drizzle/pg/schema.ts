
import { snakeCase, timestamp,integer,varchar,text,boolean,pgEnum,doublePrecision, jsonb,AnyPgColumn } from 'drizzle-orm/pg-core';
import { GeoJson } from 'drizzle-orm/postgres/client/geometry';

export const timeRecordTypeEnum = pgEnum("type", [
  "WORK_START",
  "WORK_END",
  "BREAK_START",
  "BREAK_END",
  "PERMISSION_START",
  "PERMISSION_END",
]);

export const requestStateEnum = pgEnum("state",[
    "ACCEPTED",
    "REJECTED",
    "PENDING"
])


export const timestamps = {
    createdAt: timestamp({withTimezone:true}).defaultNow().notNull(),
    updatedAt: timestamp({withTimezone:true}),
    deletedAt: timestamp({withTimezone:true})
}

export const workplace = snakeCase.table("workplace",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar().notNull(),
    color:varchar().default("#3E87FF"),
    icon: varchar(),
    restringedArea: jsonb().$type<GeoJson>(),
    isActive:boolean().default(true).notNull(),
    ...timestamps
})

export const group = snakeCase.table("group",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar().notNull(),
    color:varchar().default("#3E87FF"),
    icon:varchar(),
    isActive:boolean().default(true).notNull(),
    ...timestamps
})

export const workplaceGroup = snakeCase.table("workplaceGroup",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    workplaceId:integer().references(()=>workplace.id).unique(),
    groupId:integer().references(()=>group.id).unique(),
    ...timestamps
})

export const user = snakeCase.table("user",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    firstName: varchar().notNull(),
    lastName: varchar().notNull(),
    phoneNumber:varchar(),
    email: varchar().notNull().unique(),
    address:varchar(),
    password: varchar().notNull(),
    weeklyHours:doublePrecision(),
    maxExtraHours:doublePrecision(),
    isActive:boolean().default(true).notNull(),
    changePassword:boolean().default(false).notNull(),
    ...timestamps
})

export const session = snakeCase.table("session",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId:integer().references(()=>user.id,{onDelete:"cascade"}).notNull(),
    userAgent:text(),                                                                                                  
    ipAddress:varchar(),
    createdAt:timestamp({withTimezone:true}).defaultNow().notNull(),
    lastUsedAt:timestamp({withTimezone:true}),
    expiresAt:timestamp({withTimezone:true}).notNull(),
    revokedAt:timestamp({withTimezone:true})
})

export const refreshToken = snakeCase.table("refreshToken",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    sessionId: integer().references(()=>session.id).notNull(),
    tokenHash:varchar().notNull().unique(),
    createdAt:timestamp({withTimezone:true}).defaultNow().notNull(),
    expiresAt:timestamp({withTimezone:true}).notNull(),
    revokedAt:timestamp({withTimezone:true}),
    replaceByTokenId:integer().references(():AnyPgColumn=>refreshToken.id)
})

export const userWorkplaceGroup = snakeCase.table("userWorkplaceGroup",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId:integer().references(()=>user.id).unique(),
    workplaceGroupId:integer().references(()=>workplaceGroup.id).unique(),
    ...timestamps
})

export const rol = snakeCase.table("rol",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar().notNull().unique(),
    color: varchar(),
    icon: varchar(),
    ...timestamps
})

export const permission = snakeCase.table("permission",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar().notNull(),
    description: text(),
    ...timestamps
})

export const rolPermission = snakeCase.table("rolPermission",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    rolId: integer().references(()=>rol.id).notNull().unique(),
    permissionId:integer().references(()=>rol.id).notNull().unique(),
})

export const userRol = snakeCase.table("userRol",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId:integer().references(()=>user.id).notNull().unique(),
    rolId: integer().references(()=>rol.id).notNull().unique(),
    ...timestamps
})

export const workplaceGroupRol = snakeCase.table("workplaceGroupRol",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    workplaceGroup:integer().references(()=>user.id).notNull().unique(),
    rolId: integer().references(()=>rol.id).notNull().unique(),
    ...timestamps
})

export const recordType = snakeCase.table("recordType",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: timeRecordTypeEnum()
})

export const userRecord = snakeCase.table("userRecord",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId:integer().references(()=>user.id).notNull(),
    recordTypeId:integer().references(()=>recordType.id).notNull(),
    start: timestamp({withTimezone:true}),
    end: timestamp({withTimezone:true}),
    isActive:boolean().default(true),
    ...timestamps
})


export const calendarType = snakeCase.table("calendarType",{
    id:integer().primaryKey().generatedAlwaysAsIdentity(),
    workplaceId:integer().references(()=> workplace.id),
    name:varchar({length:100}).notNull(),
    forRequest:boolean().default(false).notNull(),
    isActive:boolean().default(true).notNull(),
    ...timestamps
})

export const calendar = snakeCase.table("calendar",{
    id:integer().primaryKey().generatedAlwaysAsIdentity(),
    userId:integer().notNull().references(()=>user.id),
    calendarTypeId:integer().references(()=>calendarType.id).notNull(),
    start:timestamp({withTimezone:true}).notNull(),
    end:timestamp({withTimezone:true}).notNull(),
    isActive:boolean().default(true).notNull(),
    ...timestamps
})

export const userRequest = snakeCase.table("userRequest",{
    id:integer().primaryKey().generatedAlwaysAsIdentity(),
    userRequestId:integer().references(()=>user.id).notNull(),
    userRequestCalendarId:integer().references(()=>calendar.id),
    userToChangeId:integer().references(()=>user.id),
    userToChangeCalendarId:integer().references(()=>calendar.id),
    requestTypeId:integer().references(()=>calendarType.id).notNull(),
    start:timestamp({withTimezone:true}).notNull(),
    end:timestamp({withTimezone:true}).notNull(),
    aditionalData:text(),
    state:requestStateEnum().notNull().default('PENDING'),
    ...timestamps
})

export const notificationType = snakeCase.table("notificationType",{
    id:integer().primaryKey().generatedAlwaysAsIdentity(),
    name:varchar().notNull()
})

export const notification = snakeCase.table("notification",{
    id:integer().primaryKey().generatedAlwaysAsIdentity(),
    user01Id:integer().references(()=>user.id),
    user02Id:integer().references(()=>user.id),
    userRequestId:integer().references(()=>userRequest.id),
    notificationType:integer().references(()=>notificationType.id).notNull(),
    message:text(),
    ...timestamps
})

export const terminal = snakeCase.table("terminal",{
    id:integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar().notNull(),
    workplaceId: integer().references(()=>workplace.id).notNull(),
    idActive:boolean().default(true).notNull(),
    ...timestamps
})
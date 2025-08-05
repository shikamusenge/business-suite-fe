// src/auth/permissions.ts
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

export const statement = {
    ...defaultStatements,
    stock: ["create", "view", "update", "delete", "list","issue","receive","reject"],
    procurement: [
        "create",
        "view",
        "update",
        "approve",
        "receive", 
        "cancel",
        "list"
        ],
    subscription: ["view", "subscribe", "unsubscribe"],
    booking: [
        "create",  // new booking
        "view",
        "update",
        "cancel",
        "checkin",
        "checkout",
        "list"
    ],

    room: [
        "create",  // room category, physical room
        "view",
        "update",
        "archive",
        "list"
    ],

    guest: [
        "view",
        "update",
        "list"
    ],

    staff: [
        "add",
        "assign",  // assign role/department
        "view",
        "update",
        "list"
    ],

    inventory: [
        "view",
        "create",
        "update",
        "stock",
        "procure",
        "list"
    ],

    housekeeping: [
        "view",  // view cleaning assignment
        "update", // completed
        "list"
    ],

    billing: [
        "create",  // invoice generation
        "view",
        "refund",
        "list"
    ],

    report: [
        "view",
        "generate",
        "export"
    ],
    order: [
        "view",
        "create",
        "export"
    ],
    request: [
        "create",
        "view",
        "update",
        "cancel",
        "list"
    ],
    tables:[
       "view",
       "create",
       "list",
       "activate"
    ]
};

export const ac = createAccessControl(statement);

export const roles = {
    worker: ac.newRole({ stock: ["view"] }),
    stockClerk: ac.newRole({ stock: ["create", "view", "update","issue"], procurement: ["view", "receive"],report:["view"] }),
    procurementClerk: ac.newRole({ procurement: ["create", "view", "cancel"] }),
    procurementManager: ac.newRole({ procurement: ["list", "view", "approve", "update", "cancel"] }),
    accountant: ac.newRole({ procurement: ["view"], stock: ["view"], report: ["view", "generate", "export"] }),
    hotelManager: ac.newRole({
        stock: ["create", "view", "update", "list"],
        procurement: ["list", "view", "approve"],
        report: ["view", "generate"],
    }),
    waiter: ac.newRole({
        booking: ["create", "view", "update", "cancel", "list"],
        guest: ["view", "update", "list"],
        order: ["view", "create", "export"],
        tables: ["view", "create", "list"]
    }),
    supervisor: ac.newRole({
        booking: ["create", "view", "update", "cancel", "list"],
        guest: ["view", "update", "list"],
        staff: ["add", "assign", "view", "update", "list"],
        inventory: ["view", "create", "update", "stock", "procure", "list"],
        housekeeping: ["view", "update", "list"],
        billing: ["create", "view", "refund", "list"],
        report: ["view", "generate"]
    }),
    subscriptionManager: ac.newRole({
    subscription: ["view", "subscribe", "unsubscribe"],
  }),
    sysadmin: ac.newRole({
    ...adminAc.statements,
    stock: statement.stock,
    procurement: statement.procurement,
    booking: statement.booking,
    room: statement.room,
    guest: statement.guest,
    staff: statement.staff,
    inventory: statement.inventory,
    housekeeping: statement.housekeeping,
    billing: statement.billing,
    report: statement.report,
    order: statement.order,
    request: statement.request,
    tables: statement.tables
  }),
} as const;

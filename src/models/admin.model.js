import { model, Schema } from "mongoose";
import { Roles } from "../const/index.js";
import { deviceSchema } from "./device.model.js";

const adminSchmea = new Schema(
    {
        username: { type: String, unique: true, required: true },
        hashedPassword: { type: String, required: true },
        isActive: { type: Boolean, default: true },
        role: {
            type: String,
            enum: [Roles.SUPERADMIN, Roles.ADMIN],
            default: Roles.ADMIN,
        },

        email: { type: String, unique: true, required: true },
        devices: [deviceSchema],
    },
    { timestamps: true, versionKey: false }
);
const Admin = model("Admin", adminSchmea);

export default Admin;

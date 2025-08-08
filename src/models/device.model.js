import { Schema } from "mongoose";

export const deviceSchema = new Schema(
    {
        deviceId: { type: String},
        osName: { type: String },
        clientName: { type: String },
        clientType: { type: String },
        deviceName: { type: String },
    },
    { timestamps: true, versionKey: false }
);

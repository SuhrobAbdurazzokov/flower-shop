import { createTransport } from "nodemailer";
import config from "../config/index.js";

export const sendOtpToMail = async (mail, otp) => {
    const transporter = createTransport({
        host: config.MAIL.MAIL_HOST,
        port: config.MAIL.MAIL_PORT,
        AUTH: {
            user: config.MAIL.MAIL_USER,
            pass: config.MAIL.MAIL_PASS,
        },

        secure: false,
    });

    const mailOptions = {
        from: config.MAIL.MAIL_USER,
        to: mail,
        subject: "Online flower shop",
        text: otp,
    };

    transporter.sendMail(mailOptions, function (err, info) {
        if (err) console.log(err);
        else console.log(info);
    });
};

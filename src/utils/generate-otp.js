import { generate } from "otp-generator";

export const generateOtp = () => {
    return generate(4, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
        digits: true,
    });
};

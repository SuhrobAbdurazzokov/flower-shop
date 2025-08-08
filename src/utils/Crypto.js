import { hash, compare } from "bcrypt";

class Crypto {
    async encrypt(data) {
        return await hash(data, 8);
    }

    async decrypt(data, encryptedData) {
        return await compare(data, encryptedData);
    }
}

export default new Crypto();

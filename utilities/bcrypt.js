import bcrypt from "bcrypt"

const hashPassword = async (plainPassword) =>{
    const saltRound = 10;
    const hashedPassword = await bcrypt.hash(plainPassword,saltRound );
    return hashedPassword;
};

const comparedPassword = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};

export{ hashPassword, comparedPassword }
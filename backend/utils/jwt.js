// import jwt from "jsonwebtoken";

// export const generateToken = (userId) => {
//   return jwt.sign(
//     {
//       id: userId,
//     },
//     process.env.JWT_SECRET,
//     {
//       expiresIn: "7d",
//     }
//   );
// };

// export const verifyToken = (token) => {
//   return jwt.verify(token, process.env.JWT_SECRET);
// };








import jwt from "jsonwebtoken";

const getJWTSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "JWT_SECRET must be configured with at least 32 characters"
    );
  }

  return secret;
};

export const generateToken = (userId) => {
  return jwt.sign(
    {
      id: userId.toString(),
    },
    getJWTSecret(),
    {
      expiresIn: "7d",
      algorithm: "HS256",
    }
  );
};

export const verifyToken = (token) => {
  return jwt.verify(
    token,
    getJWTSecret(),
    {
      algorithms: ["HS256"],
    }
  );
};

import bcrypt

class Hash:
    @staticmethod
    def bcrypt(password: str) -> str:
        # Generate salt and hash
        salt = bcrypt.gensalt()
        hashed_bytes = bcrypt.hashpw(password.encode('utf-8'), salt)
        # Return as string for DB storage
        return hashed_bytes.decode('utf-8')
        
    @staticmethod
    def verify(hashed_password: str, plain_password: str) -> bool:
        return bcrypt.checkpw(
            plain_password.encode('utf-8'), 
            hashed_password.encode('utf-8')
        )

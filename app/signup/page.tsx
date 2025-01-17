import SessionWrapper from "@/components/auth/SessionWrapper";
import Signup from "@/components/auth/signup"

export default function signup() {
    return (
        <SessionWrapper>
            <Signup/>
        </SessionWrapper>
    );
}


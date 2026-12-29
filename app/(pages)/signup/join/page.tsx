import ResetOnLeave from "@/app/components/ResetOnLeave";
import SignupScreen from "@/app/components/auth/SignupScreen";

function PageContent() {
  return <SignupScreen join />;
}

export default function Page() {
  return <ResetOnLeave><PageContent /></ResetOnLeave>;
}

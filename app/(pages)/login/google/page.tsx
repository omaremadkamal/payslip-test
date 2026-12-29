import ResetOnLeave from "@/app/components/ResetOnLeave";
import LoginScreen from "@/app/components/auth/LoginScreen";

function PageContent() {
  return <LoginScreen google />;
}

export default function Page() {
  return <ResetOnLeave><PageContent /></ResetOnLeave>;
}

import Landing from "@/components/dash/Landing";
import { redirectIfAuthenticated } from "@/utils/redirectIfAuth";

export default async function Home() {
   await redirectIfAuthenticated();
  return (
   <div>
    <Landing />
   </div>
  );
}

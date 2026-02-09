import { logout } from "@/app/(auth)/action";

export default function LogoutBtn() {
  return <form><button className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600" formAction={logout}>Log out</button></form>;
}
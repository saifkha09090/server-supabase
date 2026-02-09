import Login from "@/components/auth/Login"
import { redirectIfAuthenticated } from "@/utils/redirectIfAuth"

const login = async () => {
    await redirectIfAuthenticated()
  return (
    <div>
      <Login />
    </div>
  )
}

export default login
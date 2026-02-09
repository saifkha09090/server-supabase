import Register from "@/components/auth/Register"
import { redirectIfAuthenticated } from "@/utils/redirectIfAuth"

const register = async () => {
  await redirectIfAuthenticated()
  return (
    <div>
      <Register />
    </div>
  )
}

export default register

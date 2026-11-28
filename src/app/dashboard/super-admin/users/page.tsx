import AllUsers from "@/app/components/dashboard/super-admin/AllUsers";
import { getAllUsersByAdmin } from "@/lib/api/users";



const UsersPage = async () => {
    const users = await getAllUsersByAdmin()
    // console.log(users)
    return (
        <div>
            <AllUsers users={users} />
        </div>
    );
};

export default UsersPage;
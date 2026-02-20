import { useEffect, useState } from "react";
import { getProfileApi } from "../api/userService";
import './Profile.css'

interface User {
  name: string;
  email: string;
  age: number;
  gender: string;
  weight: number;
  height: number;
  activity: string;
  climate: string;
  userType: string;
  dailyGoal: number;
  unit: string;
}

export default function Profile() {
  const [data, setData] = useState<User | null>(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const result = await getProfileApi();
        setData(result.data);
      } catch (err: any) {
        console.log(err.response?.data);
      }
    };

    getData();
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <>
    <div className="profile-container">
        <div className="profile-card">
            <h1>Profile</h1>

            <table border={1}>
                <tbody>
                <tr>
                    <td>Name</td>
                    <td>{data.name}</td>
                </tr>
                <tr>
                    <td>Email</td>
                    <td>{data.email}</td>
                </tr>
                <tr>
                    <td>Age</td>
                    <td>{data.age}</td>
                </tr>
                <tr>
                    <td>Gender</td>
                    <td>{data.gender}</td>
                </tr>
                <tr>
                    <td>weight</td>
                    <td>{data.weight}</td>
                </tr>
                <tr>
                    <td>height</td>
                    <td>{data.height}</td>
                </tr>
                <tr>
                    <td>activity</td>
                    <td>{data.activity}</td>
                </tr>
                <tr>
                    <td>climate</td>
                    <td>{data.climate}</td>
                </tr>
                <tr>
                    <td>dailyGoal</td>
                    <td>{data.dailyGoal}</td>
                </tr>
                <tr>
                    <td>unit</td>
                    <td>{data.unit}</td>
                </tr>
                <tr>
                    <td>Usertype</td>
                    <td>{data.userType}</td>
                </tr>
                </tbody>
            </table>
        </div>
    </div>
      
    </>
  );
}
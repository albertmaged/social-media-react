import { useContext, useState } from "react";

import { Avatar, Button, Input } from "@heroui/react";
import { Camera, Lock, UserRound } from "lucide-react";
import { authContext } from "../Contexts/authContext";
import ChangePassword from "./ChangePassword";
import { Eye, EyeOff } from "lucide-react";
export default function Profile() {
  const { user } = useContext(authContext);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);

  if (!user) {
    return <p>Loading profile...</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-8">My Profile</h1>

      {/* Profile Photo */}
      <div className="flex flex-col items-center gap-3 mb-8">
        <Avatar
          src={user.photo}
          name={user.name}
          className="w-28 h-28 text-large"
        />

        <Button size="sm" variant="flat" startContent={<Camera size={16} />}>
          Change Photo
        </Button>
      </div>

      {/* Username */}
      <div className="mb-5">
        <Input
          label="Username"
          labelPlacement="outside"
          value={user.username}
          isReadOnly
          startContent={<UserRound size={18} />}
          variant="bordered"
        />
      </div>

      <Input
        type="email"
        label="Email"
        labelPlacement="outside"
        value={user.email}
        isReadOnly
        variant="bordered"
      />

      <Input
        type="text"
        label="Gender"
        labelPlacement="outside"
        value={user.gender}
        isReadOnly
        variant="bordered"
      />
      {/* Date of Birth */}
      <div className="mb-5">
        <Input
          type="date"
          label="Date of Birth"
          labelPlacement="outside"
          value={user.dateOfBirth?.slice(0, 10)}
          isReadOnly
          variant="bordered"
        />
      </div>

      <div className="mb-5">
        <Input
          type="text"
          label="Date of Birth"
          labelPlacement="outside"
          value={user.gender}
          isReadOnly
          variant="bordered"
        />
      </div>

      {/* Password */}
      <div className="mb-5">
        <Input
          type="password"
          label="Password"
          labelPlacement="outside"
          value="********"
          isReadOnly
          startContent={<Lock size={18} />}
          variant="bordered"
        />
      </div>
      <Button
        color="primary"
        variant="flat"
        onPress={() => setIsPasswordOpen(true)}
      >
        Change Password
      </Button>
      <ChangePassword
        isOpen={isPasswordOpen}
        onClose={() => setIsPasswordOpen(false)}
      />
    </div>
  );
}

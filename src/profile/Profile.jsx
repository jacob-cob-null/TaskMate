import { Button } from "./component";

const Profile = ({ photoUrl, email, name, quote }) => {
  return (
    <div className="bg-[#3282B8] rounded-2xl flex flex-col items-center justify-between p-4 shadow-inner">
      <div>
        <img
          src={photoUrl ? photoUrl : "https://avatar.iran.liara.run/public/32"}
          alt={name ? name : "Default Name"}
          className="h-[200px] w-[200px] rounded-full shadow-inner"
        />
        <h1 className="text-white text-2xl font-semibold font-head mt-2">
          {name ? name : "Default Name"}
        </h1>
        <h1 className="text-white text-xs">
          {email ? email : "default@gmail.com"}
        </h1>
        <p className="italic text-white mt-10">
          {" "}
          {quote ? quote : '"Default Quote"'}
        </p>
      </div>
      <Button />
    </div>
  );
};
export default Profile;

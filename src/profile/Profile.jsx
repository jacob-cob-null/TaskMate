const Profile = ({ photoUrl, email, name, quote }) => {
  return (
    <div className="bg-[#3282B8] rounded-2xl flex flex-col items-center justify-start p-4 gap-2">
      <img
        src={photoUrl ? photoUrl : "https://avatar.iran.liara.run/public/32"}
        alt={name ? name : "Default Name"}
        className="h-[200px] w-[200px] rounded-full shadow-inner"
      />
      <h1 className="text-white text-2xl font-semibold">
        {name ? name : "Default Name"}
      </h1>
      <h1 className="text-white text-lg">
        {email ? email : "default@gmail.com"}
      </h1>
      <p className="italic text-white mt-4">
        {" "}
        {quote ? quote : '"Default Quote"'}
      </p>
    </div>
  );
};
export default Profile;

import Profile from "./profile/Profile";

const Container = () => {
  return (
    <div className="w-[1200px] h-[600px] grid grid-cols-[250px_1fr_300px] shadow-lg gap-3">
      <div className="grid grid-rows-[1fr_200px] gap-3">
        {/*Profile*/}
        <Profile />
        {/*Spotify */}
        <div className="bg-white rounded-2xl"></div>
      </div>

      <div className="grid grid-rows-2 gap-3">
        <div className="grid grid-cols-2 rounded-2xl gap-3">
          {/*Google calendar*/}
          <div className="bg-white rounded-2xl"></div>
          {/*priority*/}
          <div className="bg-white rounded-2xl"></div>
        </div>
        {/*Tasks*/}
        <div className="bg-white rounded-2xl"></div>
      </div>

      <div className="grid grid-rows-[1fr_150px] gap-3">
        {/*Chatbot*/}
        <div className="bg-white rounded-2xl"></div>
        {/*Weather*/}
        <div className="bg-white rounded-2xl"></div>
      </div>
    </div>
  );
};
export default Container;

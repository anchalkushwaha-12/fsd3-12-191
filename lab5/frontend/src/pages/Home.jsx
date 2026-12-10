const Home = ({setLogin}) => {
    const handleLogout=()=>{
        setLogin(false);

    };

  return (
    <div>
      <h1>Home Page</h1>
      <h2>You are logged in</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Home;
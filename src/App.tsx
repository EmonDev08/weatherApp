import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

const fakeAPI = (success: boolean, delay = 1000): Promise<string> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve("OK!");
      } else {
        reject(new Error("Error!"));
      }
    }, delay);
  });
};

function App() {
  // const [count, setCount] = useState(0);
  // useEffect(() => {
  //   console.log("Count:", count);
  // }, [count]);
  // const [count, setCount] = useState(0);
  // const [name, setName] = useState("Initial Name");
  // const [data, setData] = useState<string>("");
  const apiKey = "8b1823cfd2b63dbfb156167f5c332149"

  // const fetchData = useCallback(async () => {
  //   const result = await fakeAPI(true, 1000);
  //   console.log("Data fetched:", result);
  //   setData(result);
  // }, []);

  // useEffect(() => {
  //   // fetchData();
  // }, []);

  return (
    <div className="flex w-full h-full relative items-center justify-center">
      <div className="bg-[url('background.jpg')] w-full h-full blur-lg absolute"></div>
      <div className="z-10 w-72 h-105 bg-[url('https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExY2ZrYjUwdGIydnRldmx5ZXdiMWVtYjE2cWNpdWY5eHJtaHNsNG5sdCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/G0Odfjd78JTpu/giphy.gif')] bg-cover rounded-md">
        <div className=" flex w-[65%] justify-center items-center border-white border-b-1 border-0 focus:ring-0 outline-none mx-auto text-sm">
          <FontAwesomeIcon
            icon={faSearch}
            className="pt-4 text-white flex items-end "
          />
          <input
            className=" border-0 focus:ring-0 outline-none px-2 pb-1 pt-4  text-white"
            type="text"
          />
        </div>
        <div className="flex justify-center mx-auto items-center mt-23 flex-col">
          <div className="text-white text-3xl">--</div>
          <div className="text-white text-sm">--</div>
          <div className=" text-white text-xl"> ( * )</div>
          <div className="flex text-white text-5xl mt-3 relative">
            <div>--</div>
            <div className="absolute -right-3">&deg;</div>
          </div>
        </div>
        <div className="flex text-sm text-white border-t-1 border-white mt-15">
          <div className=" flex-col flex-1 ml-3 justify-start items-start">
            <ul>
              <li>-</li>
              <li>-</li>
              <li>-</li>
              <li>-</li>
            </ul>
          </div>
          <div className="flex-1 flex-col ml-3 justify-start items-start">
            <ul>
              <li>-</li>
              <li>-</li>
              <li>-</li>
              <li>-</li>
            </ul>
          </div>
        </div>
      </div>
      {/* <button
        onClick={() => {
          fakeAPI(true, 500).then(console.log);
        }}
      >
        Call fake API
      </button> */}
      {/* <button
        onClick={async () => {
          //fakeAPI(false).then(clg);
          const result = await fakeAPI(true, 2000);
          console.log("Button clicked to call fake API", result);
        }}
      >
        Call Fake API
      </button> */}
      {/* <p>
        Edit <code>src/App.tsx</code> and save to test HMR
      </p>
      <p>Data: {data || "empty"}</p>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </div>
  );
}

export default App;

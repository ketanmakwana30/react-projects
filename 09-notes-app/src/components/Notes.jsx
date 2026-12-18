import { useState } from "react";

const Notes = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    let copyTask = [...task];

    copyTask.push({ title, details });
    setTask(copyTask);

    setTitle("");
    setDetails("");
  };

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="bg-black  min-h-screen lg:flex h-full w-full p-4 text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex flex-col lg:w-1/2 p-8 text-2xl gap-4"
      >
        <h1 className="font-bold text-3xl">Add Notes</h1>

        {/* First Title */}
        <input
          type="text"
          placeholder="Enter Note Heading"
          value={title}
          required
          onChange={function (e) {
            setTitle(e.target.value);
          }}
          className="border-2  rounded px-2  outline-none py-5"
        />

        {/* Details  */}
        <textarea
          placeholder="Write Details here"
          value={details}
          required
          onChange={function (e) {
            setDetails(e.target.value);
          }}
          className="border-2 rounded  outline-none px-2 py-5"
        ></textarea>

        <button className="bg-white rounded px-2 active:scale-99 active:bg-gray-200 py-5 outline-none text-black">
          Add note
        </button>
      </form>

      <div className=" h-full p-10  lg:border-l-2 lg:w-1/2">
        <h1 className="font-bold text-3xl">Recent Notes</h1>
        <div className="flex  flex-wrap gap-5 overflow-auto h-full  mt-5">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="h-80 flex flex-col items-center justify-between overflow-hidden w-60 bg-[url('https://i.pinimg.com/736x/d7/0f/48/d70f487d50c84b3f5a1fcd0294f1ea7f.jpg')] bg-cover rounded-2xl p-4"
              >
                <div className="">
                  <h3 className="text-black  font-bold text-2xl p-3">{elem.title}</h3>
                  <p className="text-gray-600 font-medium text-xl p-3">{elem.details}</p>
                </div>
                <button
                  onClick={function () {
                    deleteNote(idx);
                  }}
                  className="bg-red-600 w-2/3 text-white cursor-pointer rounded-xl font-bold  p-2"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Notes;

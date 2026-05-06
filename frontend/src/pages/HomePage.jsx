import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUi from "../components/RateLimitedUi";
import NoteCard from "../components/NoteCard";
import NotesNotFound from "../components/NotesNotFound.jsx";
import api from "../lib/axios.js";
import toast from "react-hot-toast"
import { Link } from "react-router";

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res =await api.get("/notes");
        console.log(res.data);
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.log("error fetching notes");
        if(error.response.status === 429) {
          setIsRateLimited(true);
        }else{
           toast.error("Failed to load notes");
        }
      } finally{
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);
  return (
    <div className="min-h-screen">
      <Navbar  />
      {isRateLimited && <RateLimitedUi />}

    <div className="max-w-7xl mx-auto p-4 mt-6">
      {loading && <div className="text-primary text-center py-auto">loading..</div>}
      {notes.length === 0 && !isRateLimited && <NotesNotFound />}
      {notes.length > 0 && !isRateLimited && (
        <Link to={"/create"} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 "> 
          {notes.map(note => (
           <NoteCard key={note._id}  note={note} setNotes={setNotes}/>

          ))}
        </Link>
      )}
    </div>
    </div>
  );
};

export default HomePage;

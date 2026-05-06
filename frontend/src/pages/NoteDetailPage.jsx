import React from "react";
import { useState, useEffect } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, TrashIcon } from "lucide-react";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
        console.log(res.data)
      } catch (error) {
        console.log("error while fetching", error);
        toast.error("failed to  fetch the note");
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, [id]);

  const handleDelete = async () => {
  
    if(!window.confirm("are you sure want to delete this note")) return;
    try {
    
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted");
      navigate("/");

    } catch (err) {
      console.log(err);
      toast.error("unable to delte this Note")
    }
  }

  const handleSave = async () => {
    if( !note.title.trim() ||  !note.content.trim()){
      toast.error("please add title and content");
      return;
    }
    setSaving(true);
    try {
      await api.put(`/notes/${id}`,  note);
      toast.success("note updated successfully");
    } catch (error) {
      console.log(error);
      toast.error("failed to save");
    } finally{
      setSaving(false);
      navigate("/");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-300 flex items-center justify-center">
        <LoaderIcon className="animate-spin" />
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-items-center justify-between mb-5">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon />
              Back to Notes
            </Link>
            <button className="btn hover:border-red-700 text-red-600 rounded-lg" onClick={handleDelete}>
              <TrashIcon className="text-red-600"/>
              Delete Note
            </button>
         
         
          </div>
          <div className="card bg-base-100">
           <div className="card-body">
           <div className="form-control mb-4 ">
             <label className="label">
              <span className="label-text">Title</span>
            </label>
            <input type="text"  value={note.title} className="input input-bordered" placeholder="enter title" onChange={(e) => setNote({...note, title: e.target.value})}></input>
           </div>

            <div className="form-control mb-4 ">
             <label className="label">
              <span className="label-text">Content</span>
            </label>
            <textarea placeholder="write your note" className="textarea textarea-bordered h-32 resize-none" value={note.content} onChange={(e) => setNote({...note, content: e.target.value})}></textarea>
           </div>

           <div className="card-actions justify-end"> 
            <button className="btn bg-green-600 text-black hover:bg-green-400" onClick={handleSave} disabled={saving}>
              {saving ? "Saving.." : "Save Note"}
            </button>
            </div>
           </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;

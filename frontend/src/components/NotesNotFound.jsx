import { PlusIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="max-w-full mx-96">
      <div className="card-body rounded-xl bg-success text-center">
        
        <span className="text-black text-xl font-extrabold mb-4">
          No Notes are found
        </span>

        <div className="text-black font-medium">
          <p>Ready to organize your thoughts? 😁</p>
          <p>Click below to create a new journey</p>
        </div>

        <div className="card-actions justify-center">
          <Link to="/create" className="btn btn-success text-black">
            <PlusIcon className="w-4 h-4" />
            New Note
          </Link>
        </div>

      </div>
    </div>
  );
};

export default NotesNotFound;
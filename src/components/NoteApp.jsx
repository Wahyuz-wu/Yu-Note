import React from "react";
import NoteList from "./NoteList";
import { getInitialData } from "../utils/data";
import NoteInput from "./NoteInput";
import SearchBar from "./SearchBar";

class NoteApp extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getInitialData(),
      keyword: "",
    };

    this.onDeleteNoteHandler = this.onDeleteNoteHandler.bind(this);
    this.onAddNoteHandler = this.onAddNoteHandler.bind(this);
    this.onArchiveNoteHandler = this.onArchiveNoteHandler.bind(this);
    this.onSearchNoteHandler = this.onSearchNoteHandler.bind(this);

  }

  onDeleteNoteHandler(id) {
    const notes = this.state.notes.filter(note => note.id !== id);
    this.setState({ notes });
  }

  onAddNoteHandler(note) {
    this.setState((prevState) => {
      return {
        notes: [...prevState.notes, note]
      };  
    });
  }

  onArchiveNoteHandler(id) {
    const notes = this.state.notes.map((note) => 
      note.id === id ? {...note, archived: !note.archived} : note
    );

    this.setState({notes});
  }

  onSearchNoteHandler(keyword) {
    this.setState({keyword});
  }

  render() {
    const filteredNotes = this.state.notes.filter((note) =>
      note.title.toLowerCase().includes(this.state.keyword.toLowerCase())
    );

    const activeNotes = filteredNotes.filter((note) => !note.archived);
    const archivedNotes = filteredNotes.filter((note) => note.archived);

    return (
      <div className="note-app">
        <h1>Yu-Note</h1>
        <SearchBar keyword={this.state.keyword} SearchKey={this.onSearchNoteHandler} />
        {this.state.keyword === "" && (
          <React.Fragment>
            <h2>Add Note</h2>
            <NoteInput addNote={this.onAddNoteHandler} />
          </React.Fragment>
        )}
        <h2>Note List</h2>
        <NoteList notes={activeNotes} onDelete={this.onDeleteNoteHandler} onArchive={this.onArchiveNoteHandler} />
        <h2>Archive</h2>
        <NoteList notes={archivedNotes} onDelete={this.onDeleteNoteHandler} onArchive={this.onArchiveNoteHandler} />
      </div>  
    );
  }
}

export default NoteApp;
import React, { useEffect, useState } from "react";
import { DataGrid } from '@mui/x-data-grid';
import styles from "../main.module.css";

function MatchTable() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all games (adjust the endpoint if needed)
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('authToken');
        const res = await fetch('http://10.33.7.91:8000/api/game/games/', {
          headers: { 'Authorization': 'Token ' + token },
        });
        if (!res.ok) throw new Error('Fehler beim Laden der Spieldaten');
        const games = await res.json();
        // Sort games by start_time ascending (earliest to latest)
        games.sort((a, b) => new Date(a.start_time) - new Date(b.start_time));
        // Transform games to DataGrid rows
        const mappedRows = games.map((game, idx) => ({
          id: game.id,
          time: `${new Date(game.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(game.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          name: `${game.team1_name} vs ${game.team2_name}`,
          points: `${game.team1_score}:${game.team2_score}`,
          field: game.pitch_number,
        }));
        setRows(mappedRows);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const columns = [
    

  { field: 'time', headerName: 'Zeit', flex: 1 },
  {
    field: 'name',
    headerName: 'Spiel',
    flex: 2,
    renderCell: (params) => {
      const [team1, team2] = params.value.split(' vs ');
      return (
        <span>
          <strong>{team1}</strong> <span style={{ fontWeight: 'normal', color: '#c7db00' }}>vs</span> <strong>{team2}</strong>
        </span>
      );
    },
  },
  { field: 'points', headerName: 'Ergebnis', flex: 1 },
  { field: 'field', headerName: 'Feld', flex: 1 },

  ];

  if (loading) return <div>Lädt...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div style={{ height: '100%', width: '100%', display: 'flex', marginTop: '27px' }}>
      <DataGrid
  className={styles.customDatagrid}
  rows={rows}
  columns={columns}
  pageSize={10}
  sx={{
    fontSize: '16px',
    fontFamily: 'Roboto, -apple-system, Helvetica, sans-serif',
    '& .MuiDataGrid-columnHeaders': {
      backgroundColor: '#D9D9D9',
      color: '#00391E',
      fontWeight: 'bold',
    },
    
'& .MuiDataGrid-row:nth-of-type(even)': {
      backgroundColor: '#f5f5f5',
    },
    '& .MuiDataGrid-row:nth-of-type(odd)': {
      backgroundColor: '#ffffff',
    },

    '& .MuiDataGrid-columnHeader': {
      display: 'flex',
      backgroundColor: '#D9D9D9',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      fontSize: '1.1rem',
    },
    '& .MuiDataGrid-columnHeaderTitle': {
      width: '100%',
      textAlign: 'center',
      display: 'block',
      fontWeight: 'bold',
    },
    '& .MuiDataGrid-row': {
      backgroundColor: '#f9f9f9',
    },
    '& .MuiDataGrid-cell': {
      fontSize: '16px',
      fontFamily: 'Roboto, -apple-system, Helvetica, sans-serif',
      textAlign: 'center',
    },
  }}
/>

      
    </div>
  );
}

export default MatchTable;

'use client';

import { useEffect, useState } from 'react';
import {
  Typography,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Box,
} from '@mui/material';
import { Edit, Delete, Add } from '@mui/icons-material';
import api from '@/utils/api';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import DeleteConfirmationModal from './DeleteConfirmationModal';

interface Stone {
  _id: string;
  name: string;
  description: string;
}

interface StoneForm {
  name: string;
  description: string;
}

export default function StonesManager() {
  const [stones, setStones] = useState<Stone[]>([]);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteName, setDeleteName] = useState<string>('');
  const [deleting, setDeleting] = useState(false);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<StoneForm>();

  useEffect(() => {
    fetchStones();
  }, []);

  const fetchStones = async () => {
    try {
      const response = await api.get('/stones');
      setStones(response.data);
    } catch (error) {
      toast.error('Failed to fetch stones');
    }
  };

  const handleOpen = (stone?: Stone) => {
    if (stone) {
      setEditingId(stone._id);
      setValue('name', stone.name);
      setValue('description', stone.description);
    } else {
      setEditingId(null);
      reset();
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingId(null);
    reset();
  };

  const onSubmit = async (data: StoneForm) => {
    try {
      if (editingId) {
        await api.put(`/stones/${editingId}`, data);
        toast.success('Stone updated successfully');
      } else {
        await api.post('/stones', data);
        toast.success('Stone created successfully');
      }
      fetchStones();
      handleClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDeleteClick = (id: string, name: string) => {
    setDeleteId(id);
    setDeleteName(name);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    
    setDeleting(true);
    try {
      await api.delete(`/stones/${deleteId}`);
      toast.success('Stone deleted successfully');
      fetchStones();
      setDeleteModalOpen(false);
      setDeleteId(null);
      setDeleteName('');
    } catch (error) {
      toast.error('Failed to delete stone');
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
    setDeleteId(null);
    setDeleteName('');
  };

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">Stones</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpen()}
        >
          Add Stone
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stones
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((stone) => (
                <TableRow key={stone._id}>
                  <TableCell>{stone.name}</TableCell>
                  <TableCell>{stone.description}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => handleOpen(stone)} color="primary">
                      <Edit />
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(stone._id, stone.name)} color="error">
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={stones.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Stone' : 'Add Stone'}</DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent>
            <TextField
              margin="normal"
              fullWidth
              label="Name"
              {...register('name', { required: 'Name is required' })}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
            <TextField
              margin="normal"
              fullWidth
              label="Description"
              multiline
              rows={3}
              {...register('description')}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              {editingId ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      <DeleteConfirmationModal
        open={deleteModalOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Stone"
        itemName={deleteName}
        loading={deleting}
      />
    </>
  );
}


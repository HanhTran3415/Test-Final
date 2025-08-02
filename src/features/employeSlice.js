import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  findEmployes,
  findEmploye,
  createEmploye,
  updateEmploye,
  deleteEmploye,
} from "../api/employeAPI";

const initialState = {
  values: null,
  value: null,
  loading: false,
  error: null,
  success: false,
};

export const getEmployes = createAsyncThunk("employe/list", async () => {
  const response = await findEmployes();
  return response.data;
});

export const getEmploye = createAsyncThunk(
  "employe/detail",
  async (employeId) => {
    const response = await findEmploye(employeId);
    return response.data;
  }
);

export const addEmploye = createAsyncThunk(
  "employe/create",
  async (employe) => {
    const response = await createEmploye(employe);
    return response.data;
  }
);

export const editEmploye = createAsyncThunk("employe/edit", async (employe) => {
  const response = await updateEmploye(employe);
  return response.data;
});

export const removeEmploye = createAsyncThunk(
  "employe/remove",
  async (employeId) => {
    const response = await deleteEmploye(employeId);
    return response.data;
  }
);

export const employeSlice = createSlice({
  name: "employe",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setSuccess: (state, action) => {
      state.success = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get all employes
      .addCase(getEmployes.pending, (state) => {
        state.success = false;
        state.loading = true;
        state.error = false;
      })
      .addCase(getEmployes.rejected, (state, action) => {
        state.success = false;
        state.loading = false;
        state.error = action.error;
      })
      .addCase(getEmployes.fulfilled, (state, action) => {
        state.success = true;
        state.loading = false;
        state.values = action.payload;
        state.error = false;
      })

      // Get single employe
      .addCase(getEmploye.pending, (state) => {
        state.success = false;
        state.loading = true;
        state.error = false;
      })
      .addCase(getEmploye.rejected, (state, action) => {
        state.success = false;
        state.loading = false;
        state.error = action.error;
      })
      .addCase(getEmploye.fulfilled, (state, action) => {
        state.success = true;
        state.loading = false;
        state.value = action.payload;
        state.error = false;
      })

      // Add employe
      .addCase(addEmploye.pending, (state) => {
        state.success = false;
        state.loading = true;
        state.error = false;
      })
      .addCase(addEmploye.rejected, (state, action) => {
        state.success = false;
        state.loading = false;
        state.error = action.error;
      })
      .addCase(addEmploye.fulfilled, (state, action) => {
        state.success = true;
        state.loading = false;
        state.value = action.payload;
        state.error = false;
      })

      // Edit employe
      .addCase(editEmploye.pending, (state) => {
        state.success = false;
        state.loading = true;
        state.error = false;
      })
      .addCase(editEmploye.rejected, (state, action) => {
        state.success = false;
        state.loading = false;
        state.error = action.error;
      })
      .addCase(editEmploye.fulfilled, (state, action) => {
        state.success = true;
        state.loading = false;
        state.value = action.payload;
        state.error = false;
      })

      // Remove employe
      .addCase(removeEmploye.pending, (state) => {
        state.success = false;
        state.loading = true;
        state.error = false;
      })
      .addCase(removeEmploye.rejected, (state, action) => {
        state.success = false;
        state.loading = false;
        state.error = action.error;
      })
      .addCase(removeEmploye.fulfilled, (state, action) => {
        state.success = true;
        state.loading = false;
        state.value = action.payload;
        state.error = false;
      });
  },
});

export const { setLoading, setError, setSuccess } = employeSlice.actions;

export const selectLoading = (state) => state.employe.loading;
export const selectError = (state) => state.employe.error;
export const selectSuccess = (state) => state.employe.success;
export const selectEmployeList = (state) => state.employe.values;
export const selectEmployeDetail = (state) => state.employe.value;
export const selectEmployeAdded = (state) => state.employe.value;
export const selectEmployeEdited = (state) => state.employe.value;
export const selectEmployeRemoved = (state) => state.employe.value;

export default employeSlice.reducer;

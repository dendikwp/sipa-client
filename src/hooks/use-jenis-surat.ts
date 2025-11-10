import { useState } from 'react';
import { DikiAlert } from 'src/components/alert-snackbar';
import { createJenis, editJenis, viewJenis } from 'src/services/jenisSuratService';
import { userData } from 'src/utils/auth-data';

const useJenisSurat = () => {

    const [listJenisSurat, setListJenisSurat] = useState(null);
    const [preloading, setPreloading] = useState(true);
    const [loading, setLoading] = useState(false);

    const showAlert = DikiAlert();

    const viewJenisSurat = async () => {
        setPreloading(true)
        try {
            const response = await viewJenis();
            setListJenisSurat(response);
        } catch (error) {
            console.error(error);
            throw error;
        } finally {
            setPreloading(false)
        }
    };

    const createJenisSurat = async (payload: any) => {
        setLoading(true)
        try {
            await createJenis({
                ...payload,
                admin: userData()?.user_name,
                level_id: userData()?.app_access?.level_id
            });
            await viewJenisSurat();
            showAlert({
                duration: 3000,
                message: "Berhasil disimpan",
                severity: "success",
                vertical: "top",
                horizontal: "center",
            })
        } catch (error) {
            console.error(error);
            showAlert({
                duration: 3000,
                message: "Gagal disimpan",
                severity: "error",
                vertical: "top",
                horizontal: "center",
            });
            throw error;
        } finally {
            setLoading(false)
        }
    };

    const editJenisSurat = async (id: string, payload: any) => {
        setLoading(true)
        try {
            await editJenis(id, payload);
            await viewJenisSurat();
            showAlert({
                duration: 3000,
                message: "Berhasil mengubah data",
                severity: "success",
                vertical: "top",
                horizontal: "center",
            })
        } catch (error) {
            console.error(error);
            showAlert({
                duration: 3000,
                message: "Gagal mengubah data",
                severity: "error",
                vertical: "top",
                horizontal: "center",
            });
            throw error;
        } finally {
            setLoading(false)
        }
    };

    return {
        createJenisSurat,
        editJenisSurat,
        viewJenisSurat,
        listJenisSurat,
        preloading,
        loading
    };

};

export default useJenisSurat;

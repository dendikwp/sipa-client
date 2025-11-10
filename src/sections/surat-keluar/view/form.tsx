import { SetStateAction, useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import { IconButton, Skeleton, TextField } from '@mui/material';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import MUISelect from '@mui/material/Select';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import FormControlLabel from '@mui/material/FormControlLabel';
import Select from 'react-select';
import { FileUploader } from "react-drag-drop-files";
import { Icon } from '@iconify/react/dist/iconify.js';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import '../style.css';

import { jwtDecode } from 'jwt-decode';
import { decryptAes } from 'src/utils/crypto-aes';
import useDropdown from 'src/hooks/use-dropdown';
import useSuratKeluar from 'src/hooks/use-surat-keluar';
import { getDateNow } from 'src/utils/get-date-now';
import { titleCase } from 'src/utils/title-case';
import { decryptURIParams } from 'src/utils/encode-url-params';

import { SimpleLayout } from 'src/layouts/simple'
import SplitButton from 'src/components/splitbutton';
import ScrollDialog from './information-dialog';
import { getRektCode } from '../utils';
import DocumentStatus from './status-document';

type penerimaTypes = {
  id: string,
  user_name: string,
  user_id: string,
  posisi1: string
}

export default function FormSuratKeluar() {
  const location = useLocation();
  const params = useParams();
  const navigate = useNavigate();

  const {
    viewJenisSurat,
    viewPenerimaSurat,
    viewTujuan,
    listJenisSurat,
    listPenerimaSurat,
    listTujuan
  }: {
    viewJenisSurat: Function;
    viewPenerimaSurat: Function;
    viewTujuan: Function;
    listJenisSurat: any[];
    listPenerimaSurat: any[];
    listTujuan: any[];
  } = useDropdown();

  const {
    generateNomorSuratKeluar,
    submitSuratKeluar,
    getDetailSK,
    getPreview,
    detail_sk,
    pdfFile,
    nomor_surat,
    loadingSubmit,
    pdfPreload
  }: {
    generateNomorSuratKeluar: Function,
    submitSuratKeluar: Function,
    getDetailSK: Function,
    getPreview: Function,
    detail_sk: any,
    pdfFile: any,
    nomor_surat: any,
    loadingSubmit: boolean,
    pdfPreload: boolean
  } = useSuratKeluar();

  // @ts-ignore
  const token = jwtDecode(decryptAes(localStorage.getItem('_accessToken')));

  const [form, setForm] = useState<any>({});
  const [tipeSurat, setTipeSurat] = useState<any>("");
  const [KDjenisSurat, setKDJenisSurat] = useState<any>("");
  const [rektorID, setRektorID] = useState<any>("");
  const [idRektor, setIDRektor] = useState<any>("");
  const [isEmergency, setIsEmergeny] = useState<any>(false);
  const [selectedPenerima, setSelectedPenerima] = useState<any>([]);
  const [statusDokumen, setStatusDokumen] = useState<any>(null);
  const [submitKey, setSubmitKey] = useState(0);
  const [isGenerateSum, setIsGenerateSum] = useState(false);

  const fileTypes = ["docx", "pdf"];
  const defaultLayout = defaultLayoutPlugin()
  const [file, setFile] = useState<any>("");
  const [isTTD, setIsTTD] = useState(false);
  const [ttd, setTTD] = useState([
    {
      label: "qr_1",
      user_id: "",
      rektor_id: "",
      qr_type: "",
      status: 0,
      // @ts-ignore
      level_id: token?.sub.app_access?.level_id,
      sign_time: ""
    }
  ])

  const handleInputForm = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getValuePenerimaSurat = (selectedOption: any) => {
    const flatToArrayPenerimaInternal = selectedOption.map((item: { id: { toString: () => any; }; }) => item.id.toString());
    setForm({ ...form, tujuan_surat: flatToArrayPenerimaInternal });
  };

  const handleChangeFile = (file_upload: SetStateAction<null>) => {
    setFile(file_upload);
  };

  const handleAddTTDForm = () => {
    const numTTD: number = ttd.length;
    setTTD(prevTTD => [
      ...prevTTD,
      {
        label: `qr_${numTTD + 1}`,
        user_id: "",
        rektor_id: "",
        qr_type: "",
        status: 0,
        // @ts-ignore
        level_id: token?.sub.app_access?.level_id,
        sign_time: ""
      }
    ]);
  };

  const handleDeleteTTDForm = (i: number) => {
    const deletedTTD = [...ttd]
    deletedTTD.splice(i, 1)
    setTTD(deletedTTD)
  };

  const handleInputTTDForm = (e: any, i: number) => {
    const newTTD = [...ttd];
    if (e.target.name === "tipe_qr") {
      newTTD[i].qr_type = e.target.value;
    } else {
      const getId = listTujuan.find(item => item.id_rektor === e.target.value);
      newTTD[i].user_id = getId.id;
      newTTD[i].rektor_id = e.target.value;
      setTTD(newTTD);
    }
  };

  const handleSubmit = async (status: string) => {
    const newForm = {
      ...form,
      ...(params.id_surat ? { id_suratkeluar: parseInt(params.id_surat, 10) } : {}),
      tanggal_surat: form?.tanggal_surat || getDateNow(),
      no_suratkeluar: nomor_surat || form.no_suratkeluar,
      status_file: status,
      qr_code: !isTTD ? [] : ttd,
      ...(file ? { file } : {})
    }

    const type = params.id_surat ? 'edit' : 'add';

    const res = await submitSuratKeluar(newForm, type, isGenerateSum);
    if (res === "valid") {
      setStatusDokumen(status);
      setSubmitKey((prevKey) => prevKey + 1);
    }
  };

  useEffect(() => {
    viewJenisSurat();
    viewPenerimaSurat();
    viewTujuan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (params.id_surat) {
      getDetailSK(params.id_surat);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const param = queryParams.get('emergency') || "";

    if (param && listJenisSurat.length > 0 && listTujuan.length > 0) {
      const data = JSON.parse(decryptURIParams(param)) || "";

      // eslint-disable-next-line eqeqeq
      const IDSelected = listTujuan.find(item => item.id_rektor == data?.kode_jabatan);
      const newTTD = [...ttd];

      setForm({
        ...form,
        no_suratkeluar: data?.no_suratemergency,
        jenis_surat: parseInt(data?.kode_surat, 10),
        tanggal_surat: data?.tanggal,
        pembuat_surat: IDSelected?.id,
        status_surat: isEmergency ? 'emergency' : 'normal'
      });
      setIsEmergeny(true);
      setIDRektor(data?.kode_jabatan);
      newTTD[0].user_id = IDSelected?.id;
      newTTD[0].rektor_id = data?.kode_jabatan;
    }
  }, [location, isEmergency, listJenisSurat, listTujuan, ttd, form]);

  useEffect(() => {
    if (detail_sk != null) {
      const rekt_code = getRektCode(detail_sk?.no_suratkeluar);
      let getIdRekt = "";

      if (listTujuan.length > 0 && detail_sk?.pembuat_surat && rekt_code) {
        getIdRekt = listTujuan.find(item => item.id === detail_sk?.pembuat_surat && item.rektor_id === rekt_code)?.id_rektor;
      }

      setForm(detail_sk);
      setIDRektor(getIdRekt);
      setTipeSurat(detail_sk.jenis_tujuan);
      setStatusDokumen(detail_sk.status_file);
      if (detail_sk?.qr_code) {
        // eslint-disable-next-line
        setIsTTD(detail_sk?.qr_code.length > 0 ? true : false);
        setTTD(detail_sk.qr_code);
      }
    }
  }, [detail_sk, listTujuan]);

  useEffect(() => {
    if (form?.tujuan_surat && listPenerimaSurat.length > 0) {
      const selectedOptions = listPenerimaSurat.filter(item =>
        form?.tujuan_surat.map(String).includes(String(item.id))
      );
      setSelectedPenerima(selectedOptions);
    }
  }, [form?.tujuan_surat, listPenerimaSurat]);

  useEffect(() => {
    if (params.id_surat) {
      getPreview(params.id_surat, isGenerateSum);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, isGenerateSum]);

  return (
    <SimpleLayout>
      <Container maxWidth="xl" sx={{ marginBottom: 15 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} lg={8}>
            <Typography variant="h3" sx={{ mb: 1 }}>
              <Icon
                icon="ion:arrow-back-outline"
                width="25px"
                style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/surat-keluar`)}
              />&nbsp;&nbsp;Form Surat Keluar
            </Typography>
            <Typography sx={{ color: 'text.secondary' }}>
              Anda dapat mengarsipkan surat disini, pastikan data yang dimasukkan benar, dan periksa sebelum menyimpan.
            </Typography>
          </Grid>
          <Grid item xs={12} lg={4}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
              <DocumentStatus status={statusDokumen} />
              <SplitButton
                key={submitKey}
                color='inherit'
                loading={loadingSubmit}
                options={
                  [
                    {
                      label: statusDokumen === "Draft" ? "Simpan Draf" : statusDokumen === "Published" ? "Simpan & Terbitkan" : "Simpan Draf",
                      onclick: () => {
                        handleSubmit(statusDokumen === "Draft" ? "Draft" : statusDokumen === "Published" ? "Published" : "Draft");
                        setFile("");
                      }
                    },
                    {
                      label: statusDokumen === "Draft" ? "Simpan & Terbitkan" : statusDokumen === "Published" ? "Simpan Draf" : "Simpan & Terbitkan",
                      onclick: () => {
                        handleSubmit(statusDokumen === "Draft" ? "Published" : statusDokumen === "Published" ? "Draft" : "Published");
                        setFile("");
                      }
                    },
                  ]
                }

                style={{ marginTop: 1 }}
              />
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ flexGrow: 1, mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} lg={6}>
              <Box sx={{ background: 'white', borderRadius: 2, padding: 2 }}>
                <Typography variant="h5" sx={{ mb: 1 }}>
                  Pengambilan Nomor Surat
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 2 }}>
                  lengkapi data dibawah ini untuk pengambilan nomor surat
                </Typography>
                <FormControl fullWidth margin='dense'>
                  <InputLabel id="jenis-select-label">Jenis Surat</InputLabel>
                  <MUISelect
                    labelId="jenis-select-label"
                    id="jenis-simple-select"
                    name="jenis_surat"
                    label="Jenis Surat"
                    onChange={(e) => {
                      const KDSelected = listJenisSurat.find(item => item.id_jenis === e.target.value);
                      handleInputForm(e);
                      setKDJenisSurat(KDSelected?.kode_jenis);
                      generateNomorSuratKeluar(KDSelected?.kode_jenis, rektorID);
                    }}
                    value={form?.jenis_surat || ''}
                    inputProps={
                      { readOnly: isEmergency || params.id_surat && true }
                    }
                  >
                    {listJenisSurat?.map((item: any, index) => (
                      <MenuItem key={index} value={item.id_jenis}>
                        {titleCase(item.keterangan_jenis)}
                      </MenuItem>
                    ))}
                  </MUISelect>

                </FormControl>
                <FormControl fullWidth margin='dense'>
                  <InputLabel id="tujuan-select-label">Jenis Tujuan Surat</InputLabel>
                  <MUISelect
                    labelId="tujuan-select-label"
                    id="tujuan-simple-select"
                    name='jenis_tujuan'
                    label="Jenis Tujuan Surat"
                    onChange={(e) => {
                      handleInputForm(e);
                      setTipeSurat(e.target.value);
                    }}
                    value={form?.jenis_tujuan || ''}
                  >
                    <MenuItem value="Internal">Internal</MenuItem>
                    <MenuItem value="Eksternal">Eksternal</MenuItem>
                  </MUISelect>
                </FormControl>
                {tipeSurat === "Internal" && (
                  <Box mt={1} mb={0.6}>
                    <Select
                      isMulti
                      name="colors"
                      options={listPenerimaSurat}
                      className="basic-multi-select"
                      classNamePrefix="select"
                      placeholder="Penerima Surat Internal"
                      getOptionLabel={(e: penerimaTypes) => e.user_name}
                      getOptionValue={(e: penerimaTypes) => e.id}
                      onChange={getValuePenerimaSurat}
                      value={selectedPenerima}
                    />
                  </Box>
                )}
                {tipeSurat === "Eksternal" && (
                  <TextField
                    id="outlined-basic"
                    type='text'
                    label="Penerima Surat Eksternal"
                    variant="outlined"
                    fullWidth
                    margin='dense'
                    onChange={(e) => setForm({ ...form, tujuan_surat: [e.target.value] })}
                    defaultValue={form?.tujuan_surat ? form?.tujuan_surat[0] : ''}
                  />
                )}
                <FormControl fullWidth margin='dense'>
                  <InputLabel id="tujuan-select-label">Kategori Surat</InputLabel>
                  <MUISelect
                    labelId="tujuan-select-label"
                    id="tujuan-simple-select"
                    name='kategori_surat'
                    label="Kategori Surat"
                    onChange={handleInputForm}
                    value={form?.kategori_surat || ''}
                  >
                    <MenuItem value="Rahasia">Rahasia</MenuItem>
                    <MenuItem value="Penting">Penting</MenuItem>
                    <MenuItem value="Biasa">Biasa</MenuItem>
                  </MUISelect>
                </FormControl>
                <FormControl fullWidth margin='dense'>
                  <InputLabel id="pembuat-select-label">Pembuat Surat</InputLabel>
                  <MUISelect
                    labelId="pembuat-select-label"
                    id="pembuat-simple-select"
                    name='pembuat_surat'
                    label="Pembuat Surat"
                    onChange={(e) => {
                      const IDSelected = listTujuan.find(item => item.id_rektor === e.target.value);
                      setForm({ ...form, pembuat_surat: IDSelected?.id });
                      setIDRektor(e.target.value);
                      handleInputTTDForm(e, 0);
                      setRektorID(IDSelected?.rektor_id);
                      generateNomorSuratKeluar(KDjenisSurat, IDSelected?.rektor_id)
                    }}
                    value={idRektor}
                    inputProps={
                      { readOnly: isEmergency || params.id_surat && true }
                    }
                  >
                    {listTujuan?.map((item: any, index) => (
                      <MenuItem value={item.id_rektor} key={index} >
                        {item.rektor_name} - {item.ketkode_rektor}
                      </MenuItem>
                    ))}
                  </MUISelect>
                </FormControl>
                <TextField
                  id="outlined-basic"
                  label="Tentang atau Perihal Surat"
                  variant="outlined"
                  fullWidth margin='dense'
                  name='perihal_surat'
                  multiline
                  rows={2}
                  onChange={handleInputForm}
                  value={form?.perihal_surat || ''}
                />
                <TextField
                  id="outlined-basic"
                  type='date'
                  label="Tanggal"
                  variant="outlined"
                  fullWidth
                  margin='dense'
                  InputLabelProps={{ shrink: true }}
                  sx={{ marginTop: 1.5 }}
                  inputProps={
                    { readOnly: true }
                  }
                  value={form.tanggal_surat || getDateNow()}
                />
                <Tooltip title='Untuk mengamankan nomor surat anda jangan lupa untuk disimpan (draf/terbitkan)'>
                  <TextField
                    id="outlined-basic"
                    label="Nomor Surat"
                    variant="outlined"
                    fullWidth
                    margin='dense'
                    InputLabelProps={{ shrink: true }}
                    sx={{ marginTop: 1.5 }}
                    value={form.no_suratkeluar || nomor_surat || '.../.../.../.../.../...'}
                    inputProps={
                      { readOnly: true }
                    }
                  />
                </Tooltip>
              </Box>
              <Box sx={{ background: 'white', borderRadius: 2, padding: 2, marginTop: 2 }}>
                <Grid container spacing={2}>
                  <Grid item xs={10} lg={10}>
                    <Typography variant="h5" sx={{ mb: 1 }}>
                      Patch Surat
                    </Typography>
                  </Grid>
                  <Grid item xs={2} lg={2}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginTop: -0.7 }}>
                      <ScrollDialog />
                    </Box>
                  </Grid>
                </Grid>
                {(tipeSurat === "Internal" && pdfFile) && (
                  <>
                    <FormControlLabel
                      sx={{ marginTop: 1, marginBottom: 1 }}
                      control={<Switch color="primary" />}
                      label="Tampilkan Jumlah Surat Sesuai Penerima"
                      labelPlacement="end"
                      checked={isGenerateSum}
                      onChange={() => setIsGenerateSum(!isGenerateSum)}
                    />
                    <Tooltip title="Menghasilkan otomatis (opsional) jumlah surat sesuai dengan jumlah penerima surat. Ex.
                      jika penerima surat a/n diki dan dendik (2 orang), maka otomatis
                      akan membuatkan 2 buah surat yang sama dengan nama penerima berbeda (Kepada Yth.., dsb)"
                      sx={{ marginLeft: -1.5, marginTop: 0.16 }}>
                      <IconButton>
                        <Icon
                          icon="duo-icons:info"
                          color='#3282d1'
                          width="22px"
                        />
                      </IconButton>
                    </Tooltip>
                  </>
                )}
                <Typography sx={{ color: 'text.secondary', mb: 2 }}>
                  upload surat (.docx) untuk melakukan patching nomor surat dan digitalisasi surat. Atau file (.pdf) tanpa patching.
                </Typography>
                <FileUploader fileOrFiles={file} handleChange={handleChangeFile} name="file" types={fileTypes} />
                <FormControlLabel
                  sx={{ marginTop: 2, marginBottom: 1 }}
                  control={<Switch color="primary" />}
                  label="Pasang Tanda Tangan Digital (QR)"
                  labelPlacement="end"
                  checked={isTTD}
                  onChange={() => {
                    setIsTTD(!isTTD);
                    if (form?.qr_code.length < 1) {
                      const IDSelected = listTujuan.find(item => item.id === form?.pembuat_surat);
                      setTTD(prevTTD => [
                        ...prevTTD,
                        {
                          label: `qr_1`,
                          user_id: form?.pembuat_surat,
                          rektor_id: IDSelected.id_rektor,
                          qr_type: "",
                          status: 0,
                          // @ts-ignore
                          level_id: token?.sub.app_access?.level_id,
                          sign_time: ""
                        }
                      ]);
                    }
                  }}
                  disabled={!form.pembuat_surat && true}
                />
                {isTTD ?
                  <>
                    {ttd.map((list, i) => (
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={8} lg={9}>
                          <FormControl fullWidth margin='dense' key={i}>
                            <InputLabel id={`tujuan-select-label-${i}`}>Penandatangan {i + 1}</InputLabel>
                            <MUISelect
                              labelId={`tujuan-select-label-${i}`}
                              id={`tujuan-simple-select-${i}`}
                              label={`Penandatangan ${i + 1}`}
                              value={list.rektor_id}
                              onChange={(e) => handleInputTTDForm(e, i)}
                              inputProps={{ readOnly: (i === 0 && form.pembuat_surat) }}
                            >
                              {listTujuan?.map((item: any, index) => (
                                <MenuItem key={index} value={item.id_rektor}>{item.rektor_name} - {item.ketkode_rektor}</MenuItem>
                              ))}
                            </MUISelect>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12} md={4} lg={3}>
                          <FormControl fullWidth margin='dense' key={i}>
                            <InputLabel id={`tipe-qr-${i}`}>Tipe QR</InputLabel>
                            <MUISelect
                              labelId={`tipe-qr-${i}`}
                              id={`tipe-qr-${i}`}
                              label="tipe-qr"
                              name='tipe_qr'
                              onChange={(e) => handleInputTTDForm(e, i)}
                              defaultValue={list.qr_type}
                            >
                              <MenuItem value="From File">From File</MenuItem>
                              <MenuItem value="Auto Generate">Auto Generate</MenuItem>
                            </MUISelect>
                          </FormControl>
                        </Grid>
                      </Grid>
                    ))}
                    <Grid container justifyContent="center" alignItems="center" mt={1}>
                      {ttd.length > 1 ?
                        <Grid item>
                          <Tooltip title="hapus penandatangan">
                            <IconButton sx={{ margin: 'auto' }} onClick={() => handleDeleteTTDForm(ttd.length - 1)}>
                              <Icon
                                icon="line-md:minus"
                                color='red'
                                width="25px"
                                style={{ cursor: 'pointer' }}
                              />
                            </IconButton>
                          </Tooltip>
                        </Grid>
                        : null}
                      <Grid item>
                        <Tooltip title="tambah penandatangan">
                          <IconButton sx={{ margin: 'auto' }} onClick={handleAddTTDForm}>
                            <Icon
                              icon="line-md:plus"
                              color='#3282d1'
                              width="25px"
                              style={{ cursor: 'pointer' }}
                            />
                          </IconButton>
                        </Tooltip>
                      </Grid>
                    </Grid>
                  </>
                  : null}
              </Box>
            </Grid>
            <Grid item xs={12} lg={6} maxHeight="120vh">
              {pdfPreload ?
                <Skeleton variant="rectangular" animation="wave" height="100vh" sx={{ borderRadius: '10px' }} />
                :
                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js">
                  <Viewer fileUrl={pdfFile || "/dummy.pdf"}
                    plugins={[defaultLayout]}
                  />
                </Worker>
              }
            </Grid>
          </Grid>
        </Box>
      </Container>
    </SimpleLayout>
  )
}

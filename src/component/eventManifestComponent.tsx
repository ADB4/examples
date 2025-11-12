import React, {useState, useEffect} from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimeField } from '@mui/x-date-pickers/DateTimeField';
import dayjs, { Dayjs } from 'dayjs';

export interface EventInterface {
    id: number;
    name: string;
    location: string;
    modalOne: ModalOneInterface;
}

interface ModalOneInterface {
    startWindow: Dayjs[];
    endWindow: Dayjs[];
    altitude: number;
    runtime: number;
}
export type ValueOf<T> = T[keyof T];


const ModalOne: React.FC<{
    props: ModalOneInterface;
    onEdit: (field: keyof ModalOneInterface, value: ValueOf<ModalOneInterface>) => void;
    onClose: () => void;
}> = ({ props, onEdit, onClose }) => {
    const handleClose = () => {
        onClose();
    }
    const style: React.CSSProperties = {
        position: 'absolute',
        width: '38.0rem',
        height: '32.0rem',
        paddingLeft: '2.0rem',
        paddingRight: '2.0rem',
        backgroundColor: 'white',
    }
    const row: React.CSSProperties = {
        marginTop: '1.0rem',
        justifyContent: 'space-between',
        alignItems: 'center',
    }
    const input1: React.CSSProperties = {
        width: '60%',
    }
    return (
            <Modal
                sx={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}
                open={true}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Stack sx={style}>
                    <Stack direction="row" sx={row} spacing={2}>
                        <Typography>FIELD1</Typography>
                        <TextField
                            sx={input1}
                            value={props.altitude}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                onEdit('altitude', Number(e.target.value));
                            }}
                        />
                    </Stack>
                    <Stack direction="row" sx={row} spacing={2}>
                        <Typography>FIELD2</Typography>
                        <TextField
                            sx={input1}
                            value={props.runtime}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                onEdit('runtime', Number(e.target.value));
                            }}
                        />
                    </Stack>
                    <Stack direction="row" sx={row} spacing={2}>
                        <Typography>DATE1</Typography>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimeField
                        label="BEGIN"
                        value={props.startWindow[0]}
                        onChange={(newValue) => {
                            onEdit('startWindow', [dayjs(newValue), props.startWindow[1]])
                        }}
                        />
                        </LocalizationProvider>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DateTimeField
                        label="END"
                        value={props.startWindow[1]}
                        onChange={(newValue) => {
                            onEdit('startWindow', [props.startWindow[0], dayjs(newValue)])
                        }}
                        />
                        </LocalizationProvider>
                    </Stack>
                </Stack>
            </Modal>
    )
}
const EventManifest: React.FC<{
    props?: EventInterface;
}> = ({props}) => {
    const [activeModal, setActiveModal] = useState<string>('');
    const [editingModalOne, setEditingModalOne] = useState<ModalOneInterface>(props ? props.modalOne : {
        startWindow: [dayjs(), dayjs().add(1, 'hour')],
        endWindow: [dayjs().add(4, 'hour'), dayjs().add(5, 'hour')],
        altitude: 1000,
        runtime: 600
    })
    const handleEditModalOne = (field: keyof ModalOneInterface, value: ValueOf<ModalOneInterface>) => {
        setEditingModalOne(prev => ({...prev, [field]: value}));
    }
    const handleCloseModal = () => {
        setActiveModal('');
    }
    const ManifestContainer: React.CSSProperties = {
        width: '100%',
        maxWidth: '42.0rem',
        height: 'calc(100% - 4.0rem)',
        backgroundColor: 'white',
        margin: 'auto',
        justifyContent: 'flex-start',
        alignItems: 'center'
    }
    const ManifestInfo: React.CSSProperties = {
        width: 'calc(100% - 2.0rem)',
        height: '18rem',
        flexGrow: '0',
        marginTop: '1.0rem',
        rowGap: '2.0rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignContent: 'center',
        borderRadius: '1.0rem',
        backgroundColor: 'gray',
    }
    const ManifestActions: React.CSSProperties = {
        width: 'calc(100% - 2.0rem)',
        marginBottom: '1.0rem',
        display: 'flex',
        flexGrow: '2',
        borderRadius: '1.0rem',
        backgroundColor: 'gray',
    }
    const InfoLabel: React.CSSProperties = {
        width: 'calc(50% - 1.0rem)',
        height: '2.0rem',
        backgroundColor: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: 'auto',
    }
    const actionButton: React.CSSProperties = {
        width: 'fit-content',
        height: '2.0rem',
        backgroundColor: 'white',
        paddingLeft: '1.0rem',
        paddingRight: '1.0rem'
    }
    return (
        <Stack sx={ManifestContainer}>
            <Stack direction="row" sx={ManifestInfo}>
               <Typography sx={InfoLabel} variant="body1">
                    Huh
               </Typography>
               <Typography sx={InfoLabel} variant="body1">
                    Huh
               </Typography>
               <Typography sx={InfoLabel} variant="body1">
                    Huh
               </Typography>
               <Typography sx={InfoLabel} variant="body1">
                    Huh
               </Typography>
               <Typography sx={InfoLabel} variant="body1">
                    Huh
               </Typography>
               <Typography sx={InfoLabel} variant="body1">
                    Huh
               </Typography>
            </Stack>
            <br/>
            <Box sx={ManifestActions}>
                <Button sx={actionButton} onClick={() => setActiveModal('modalOne')}>hey</Button>
                {activeModal === 'modalOne' && (
                    <ModalOne props={editingModalOne} onClose={handleCloseModal} onEdit={handleEditModalOne}/>
                )}
            </Box>
        </Stack>
    )
}

export default EventManifest;
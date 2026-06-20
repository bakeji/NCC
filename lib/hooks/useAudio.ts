import { getAuth } from "firebase/auth"
import { 
    addDoc, 
    collection, 
    doc, 
    getFirestore, 
    onSnapshot, 
    updateDoc, 
    deleteDoc,
    query,
    where,
    orderBy,
    Timestamp,
    serverTimestamp
} from "firebase/firestore"
import { useEffect, useState, useCallback } from "react"
import { app } from "../firebase.config"
import { toast } from "sonner"
import { uploadImage } from "../uploadImage"


export interface Audio{
        id:string
        title:string
        speaker: string
        date: string
        duration?: string
        coverImage?: string
        audioUrl: string
        description?: string
        scriptures?: string
        tags?: string
        created?:Timestamp
        updated?:Timestamp
}

type AudioFormData = Omit< Audio, 'id==' | 'created' | 'updated' | 'image'> &{ image?: File }

// Hook for all AudiosOperations

export function  useAudio(){
    const [audios, setAudios] = useState<Audio[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const auth = getAuth(app)
    const db = getFirestore(app)
    const user = auth.currentUser

    // get all audios

    useEffect(()=>{
        const AudioRef = collection(db, 'audios')
        const q = query(AudioRef, orderBy('created', 'desc'))

        const unsubscribe = onSnapshot(
            q,
            (snapshot) =>{
                console.log('snapshot size', snapshot.size)
                console.log('snapshot docs:', snapshot.docs)
                const audiosData = snapshot.docs.map(doc=>({
                    id:doc.id,
                    ...doc.data()
                } as Audio ))
                setAudios(audiosData)
                console.log('audiosData:', audiosData)
                console.log(audios)
                setLoading(false)
            },
            (err)=> {
                setError(err.message)
                console.log(err.message)
                setLoading(false)
                toast.error(`Error fetching audios: ${err.message}`)
            }
        )

        return ()=>unsubscribe()
    }, [])


    // Delete Audios

    const deleteAudio = useCallback(async (audioId:string)=>{
        if(!user){
            toast.error('you must be logged in to delete a audio ')
            return false
        }
        try{
            await deleteDoc(doc(db, 'audios', audioId))
            toast.success('audio deleted successfully!')
            return true;
        } catch (error) {
            const errorMessage = (error as Error).message
            toast.error(`Error deleting audio: ${errorMessage}`)
            return false
        }
    }, [user?.uid])

    return {
        audios,
        loading,
        error,
        deleteAudio
    }

}

// hook for single audio operations

export function useSingleAudio(audioId:string | null) {
    const [audio, setAudio] = useState<Audio| null>(null)
     const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    
      const auth = getAuth(app)
    const db = getFirestore(app)
    const user = auth.currentUser


    useEffect(()=>{
        if(!audioId) {
            setLoading(false)
            return
        }

        const audioRef = doc(db, 'audios', audioId)
        const unsubscribe = onSnapshot(
            audioRef,
            (snapshot) =>{
                if(snapshot.exists()){
                    setAudio({
                        id:snapshot.id,
                        ...snapshot.data()
                    } as Audio)
                } else{
                    setError('Audio not found')
                }
                setLoading(false)
            },
            (err) =>{
                setError(err.message)
                setLoading(false)
                toast.error(`Error fetching Audio: ${err.message}`)
            }
        )
        return () => unsubscribe()
    }, [audioId])


    // Update Audio
    const updateAudio = useCallback(async (data:Partial<AudioFormData>) =>{
        if(!audioId || !user) {
            toast.error('Invalid Audio id or User not authenticatated')
            return false
        }

        try{
            let imageUrl:string | undefined
            if(data.image instanceof File) {
                imageUrl = await uploadImage(data.image)
            }

            const audioRef = doc(db, 'audios', audioId)
            await updateDoc(audioRef, {
                ...data,
                ...(imageUrl && {image: imageUrl}),
                updated: Timestamp.now()
            })
            toast.success('audio updated successfully!')
            return true
        } catch (error) {

            const errorMessage = (error as Error).message
            toast.error(`Error updating audio: ${errorMessage}`)
            return false
        }

    }, [audioId, user?.uid])


    return{
        audio,
        loading,
        error,
        updateAudio
    }
}
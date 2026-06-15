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


export interface Sermon{
        id:string
        title:string
        speaker: string
        date: string
        duration?: string
        videoThumbnail?: string
        videoUrl: string
        description?: string
        scriptures?: string
        tags?: string
        created?:Timestamp
        updated?:Timestamp
}

type SermonFormData = Omit< Sermon, 'id==' | 'created' | 'updated' | 'image'> &{ image?: File }

// Hook for all Sermons Operations

export function  useSermons(){
    const [sermons, setSermons] = useState<Sermon[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const auth = getAuth(app)
    const db = getFirestore(app)
    const user = auth.currentUser

    // get all sermons

    useEffect(()=>{
        const SermonRef = collection(db, 'sermons')
        const q = query(SermonRef, orderBy('created', 'desc'))

        const unsubscribe = onSnapshot(
            q,
            (snapshot) =>{
                console.log('snapshot size', snapshot.size)
                console.log('snapshot docs:', snapshot.docs)
                const sermonsData = snapshot.docs.map(doc=>({
                    id:doc.id,
                    ...doc.data()
                } as Sermon ))
                setSermons(sermonsData)
                console.log('sermonsData:', sermonsData)
                console.log(sermons)
                setLoading(false)
            },
            (err)=> {
                setError(err.message)
                console.log(err.message)
                setLoading(false)
                toast.error(`Error fetching sermons: ${err.message}`)
            }
        )

        return ()=>unsubscribe()
    }, [])


    // Delete Sermons

    const deleteSermon = useCallback(async (sermonId:string)=>{
        if(!user){
            toast.error('you must be logged in to delete a sermon  ')
            return false
        }
        try{
            await deleteDoc(doc(db, 'sermons', sermonId))
            toast.success('sermon deleted successfully!')
            return true;
        } catch (error) {
            const errorMessage = (error as Error).message
            toast.error(`Error deleting sermon: ${errorMessage}`)
            return false
        }
    }, [user?.uid])

    return {
        sermons,
        loading,
        error,
        deleteSermon
    }

}

// hook for single Sermon operations

export function useSingleSermon(sermonId:string | null) {
    const [sermon, setSermon] = useState<Sermon | null>(null)
     const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    
      const auth = getAuth(app)
    const db = getFirestore(app)
    const user = auth.currentUser


    useEffect(()=>{
        if(!sermonId) {
            setLoading(false)
            return
        }

        const sermonRef = doc(db, 'sermons', sermonId)
        const unsubscribe = onSnapshot(
            sermonRef,
            (snapshot) =>{
                if(snapshot.exists()){
                    setSermon({
                        id:snapshot.id,
                        ...snapshot.data()
                    } as Sermon)
                } else{
                    setError('Sermon not found')
                }
                setLoading(false)
            },
            (err) =>{
                setError(err.message)
                setLoading(false)
                toast.error(`Error fetching Sermon: ${err.message}`)
            }
        )
        return () => unsubscribe()
    }, [sermonId])


    // Update Sermon
    const updateSermon = useCallback(async (data:Partial<SermonFormData>) =>{
        if(!sermonId || !user) {
            toast.error('Invalid Sermon id or User not authenticatated')
            return false
        }

        try{
            let imageUrl:string | undefined
            if(data.image instanceof File) {
                imageUrl = await uploadImage(data.image)
            }

            const sermonRef = doc(db, 'sermons', sermonId)
            await updateDoc(sermonRef, {
                ...data,
                ...(imageUrl && {image: imageUrl}),
                updated: Timestamp.now()
            })
            toast.success('sermon updated successfully!')
            return true
        } catch (error) {

            const errorMessage = (error as Error).message
            toast.error(`Error updating setrmon: ${errorMessage}`)
            return false
        }

    }, [sermonId, user?.uid])


    return{
        sermon,
        loading,
        error,
        updateSermon
    }
}
import { database } from "../database/DB.js";

export const addBeat = async (beatName: string, beatDate: string) => {

    console.log('beatDate =====>>>> ',beatDate);
     console.log('beatName =====>>>> ',beatName);
    
  return await database.write(async () => {
    const newBeat = await database.get("Beat").create((beat: any) => {
      beat.beatSFId = Date.now()
      beat.beatName = beatName;
      beat.beatDate = beatDate;
    });

    console.log('new beat added ====>>>> ',newBeat);
    

    return newBeat;
  });
};



export const getAllBeats = async () => {
  const beatsCollection = database.get("Beat");

  const beats = await beatsCollection.query().fetch();

  return beats;
};


export const deleteBeat = async (beat) => {
  await database.write(async () => {
    await beat.destroyPermanently();
  });
};


export const fetchAllBeats = async () => {
  const beatCollection = database.collections.get("Beat");
  const beats = await beatCollection.query().fetch();
  return beats;
};



import { Q } from '@nozbe/watermelondb';

// export const getBeatByDate = async (selectedDate: string) => {
//   if (!selectedDate) return [];

//   // const normalized = selectedDate.replace(/-/g, '/').trim();

//   const beatCollection = database.collections.get('Beat');
//   const beats = await beatCollection
//     .query(
//       Q.or(
//         Q.where('Beatday_Date', selectedDate),
//         Q.where('Beatday_Date', selectedDate)
//       )
//     )
//     .fetch();

//   return beats;
// };



export const getBeatByDate = async (selectedDate: string) => {
  if (!selectedDate) return [];

  console.log('selectedDate in get beat by date ======>>>>>> ',selectedDate);
  

  const beatCollection = database.collections.get('Beat');
  const beats = await beatCollection
    .query(Q.where('Beatday_Date', selectedDate))
    .fetch();

    console.log('beats in get beat by date ========>>>>>> ',beats);
    

  return beats;
};

import { Q } from '@nozbe/watermelondb/index.js';
import {database} from '../database/DB.js';

export const addVisit = async (data) => {

  return await database.write(async () => {

    const newVisit = await database
      .get("Visit")
      .create((visit) => {

        visit.visitName = data.visitName;
        visit.beatId = data.beatId;
        visit.ownerNumber = data.ownerNumber;
        visit.visitLat = data.visitLat;
        visit.visitLong = data.visitLong;
        visit.visitClass = data.visitClass;
        visit.visitChannel = data.visitChannel;
        visit.visitSubChannel = data.visitSubChannel;
        visit.visitAddress = data.visitAddress;
        visit.visitStatus = data.visitStatus;

      });

      console.log('newvisist =====>>>>> ',newVisit);
      

    return newVisit;
  });

};


export const getAllVisits = async () => {

  const visitsCollection = database.get("Visit");

  const visits = await visitsCollection.query().fetch();

  return visits;

};



export const deleteVisit = async (visit) => {

  await database.write(async () => {
    await visit.destroyPermanently();
  });

};




export const updateVisit = async (visit, data) => {

  await database.write(async () => {

    await visit.update(v => {

      v.visitName = data.visitName
      v.beatId = data.beatId
      v.ownerNumber = data.ownerNumber
      v.visitLat = data.visitLat
      v.visitLong = data.visitLong
      v.visitClass = data.visitClass
      v.visitChannel = data.visitChannel
      v.visitSubChannel = data.visitSubChannel
      v.visitAddress = data.visitAddress
      v.visitStatus = data.visitStatus

    })

  })

}


export const updateVisitStatusById = async (visitId, visitStatus) => {
  if (!visitId) return null;

  const visitCollection = database.collections.get('Visit');
  const visit = await visitCollection.find(String(visitId));

  await database.write(async () => {
    await visit.update(v => {
      v.visitStatus = visitStatus;
    });
  });

  return visit;
}


export const getVisitsBySelectedDate =  async (selectedDate) => {
  if(!selectedDate) return [];

  const beats = await database.collections.get('Beat').query(Q.where('Beatday_Date', selectedDate)).fetch();

  const beatIds = beats.map((b) => b.beatSFId);

  if (beatIds.length === 0) return [];

  const visits = await database
    .collections
    .get('Visit')
    .query(Q.where('Beatday_Id', Q.oneOf(beatIds)))
    .fetch();

    console.log('visits in getVisitsBySelectedDate ======>>>>>> ',visits);
    

  return visits;
}




export const getVisitsByBeatId = async (beatId) => {

  const visitCollection = database.collections.get('Visit')

  const visits = await visitCollection
    .query(
      Q.where('Beatday_Id', beatId)
    )
    .fetch()

  console.log('visits by beat =====>>', visits)

  return visits
}









export const swapVisitsBetweenBeats = async (currentBeatId, selectedBeatId) => {
  const visitCollection = database.collections.get('Visit');

  const currentBeatVisits = await visitCollection
    .query(Q.where('Beatday_Id', currentBeatId))
    .fetch();

  const selectedBeatVisits = await visitCollection
    .query(Q.where('Beatday_Id', selectedBeatId))
    .fetch();

  await database.write(async () => {
    for (const visit of currentBeatVisits) {
      await visit.update(v => {
        v.beatId = selectedBeatId;
      });
    }

    for (const visit of selectedBeatVisits) {
      await visit.update(v => {
        v.beatId = currentBeatId;
      });
    }
  });

  return true;
};

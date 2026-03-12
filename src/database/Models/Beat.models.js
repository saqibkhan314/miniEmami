import {Model} from '@nozbe/watermelondb'
import { field } from '@nozbe/watermelondb/decorators'

export default class Beat extends Model {
    static table = 'Beat'
    @field('Beat_SF_Id') beatSFId;
    @field('Beatday_Name') beatName;
    @field('Beatday_Date') beatDate;

}
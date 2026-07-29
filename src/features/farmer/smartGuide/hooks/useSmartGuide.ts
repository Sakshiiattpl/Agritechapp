import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  SMART_GUIDE_MENU,
  CROP_ADVISORIES,
  PEST_DISEASES,
  CALENDAR_TASKS,
  FARMING_TASKS,
} from "../data/smartGuide.data";

import {
  setMenu,
  setAdvisories,
  setDiseases,
  setCalendar,
  setTasks,
} from "../redux/smartGuide.slice";

import {
  selectSmartGuide,
} from "../selectors/smartGuide.selectors";

export function useSmartGuide() {
  const dispatch = useDispatch();

  const state = useSelector(selectSmartGuide);

  useEffect(() => {
    dispatch(setMenu(SMART_GUIDE_MENU));
    dispatch(setAdvisories(CROP_ADVISORIES));
    dispatch(setDiseases(PEST_DISEASES));
    dispatch(setCalendar(CALENDAR_TASKS));
    dispatch(setTasks(FARMING_TASKS));
  }, [dispatch]);

  return state;
}
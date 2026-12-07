import "leaflet/dist/leaflet.css";
import "leaflet-gesture-handling/dist/leaflet-gesture-handling.css";

import { icon } from "leaflet";
import { GestureHandling } from "leaflet-gesture-handling";
import { ReactElement, useEffect, useState } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";

import styles from "./leafletMap.module.css";
import type { MapLeafletProps } from "./moduleLeafletMap.types";

const ICON = icon({
  iconUrl: "./assets/marker_icon.webp",
  iconSize: [32, 32],
});

export const MapLeaflet = (datas: MapLeafletProps): ReactElement | null => {
  const { places, openTimesTitle, openTimes, title, bigTitle } = datas;

  const [selectedPosition, setSelectedPosition] = useState<[number, number]>([
    places.length ? places[0].position[0] : 0,
    places.length ? places[0].position[1] : 0,
  ]);

  const [init, setInit] = useState<boolean>(true);

  if (!places.length) {
    return null;
  }

  // const onClickMarker = (id) => {
  //   // TODO: handle click on marker
  // };
  const zoom = 13;

  const LocationMarker = () => {
    const map = useMapEvents({
      locationfound(e) {
        map.flyTo(e.latlng, map.getZoom());
      },
    });

    return null;
  };
  const GestureHandlingSetter = () => {
    const map = useMap() as any;

    useEffect(() => {
      map.gestureHandling.enable();
      map.addHandler("gestureHandling", GestureHandling);
      setInit(false);
    }, [map]);

    return null;
  };

  return (
    <section className={styles.section}>
      {bigTitle ? <h2 className={styles.bigTitle}>{bigTitle}</h2> : null}
      <div className={styles.container}>
        <div className={styles.list}>
          <div className={styles.listSection}>
            <h2 className={styles.title}>{title}</h2>
            <div
              key={places[0].id}
              onClick={() => {
                setSelectedPosition([
                  places[0].position[0],
                  places[0].position[1],
                ]);
              }}
            >
              {places[0].address ? (
                <p className={styles.listItemText}>{places[0].address}</p>
              ) : null}
              {places[0].phone ? (
                <p className={styles.listItemText}>{places[0].phone}</p>
              ) : null}
            </div>
          </div>
          {openTimes ? (
            <div className={styles.listSection}>
              <h2 className={styles.title}>{openTimesTitle}</h2>
              <div className={styles.listContainer}>
                {openTimes.map((openTime) => (
                  <div key={`${openTime.days}-${openTime.hours}`}>
                    <p className={styles.listItemText}>{openTime.days}</p>
                    <p className={styles.listItemText}>{openTime.hours}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
        <MapContainer
          className={styles.mapContainer}
          id="map-id"
          center={selectedPosition}
          zoom={zoom}
          scrollWheelZoom={false}
          doubleClickZoom={true}
          minZoom={2}
          preferCanvas={false}
          whenReady={() => console.warn(">>> Map Ready")}
        >
          <TileLayer
            url="https://{s}.tile.osm.org/{z}/{x}/{y}.png"
            noWrap={true}
          />
          {places.map((place) => (
            <Marker
              key={`marker_contact_list_${place.id}`}
              position={place.position}
              icon={ICON}
              // eventHandlers={{
              //   click: () => {
              //     onClickMarker(place.id);
              //   },
              // }}
            />
          ))}
          <LocationMarker />
          {init && <GestureHandlingSetter />}
        </MapContainer>
      </div>
    </section>
  );
};

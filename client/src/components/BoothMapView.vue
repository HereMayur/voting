<template>
  <v-card>
    <v-card-title class="info white--text">
      <v-icon left color="white">mdi-map</v-icon>
      Polling Booth Locations
      <v-spacer />
      <v-btn-toggle
        v-model="mapView"
        dense
        dark
      >
        <v-btn small value="turnout">
          <v-icon left>mdi-chart-pie</v-icon>
          Turnout
        </v-btn>
        <v-btn small value="alerts">
          <v-icon left>mdi-alert</v-icon>
          Alerts
        </v-btn>
      </v-btn-toggle>
    </v-card-title>
    
    <v-card-text class="pa-0">
      <div id="map" style="height: 400px; width: 100%;"></div>
    </v-card-text>
  </v-card>
</template>

<script>
import { mapGetters } from 'vuex'
import L from 'leaflet'

export default {
  name: 'BoothMapView',
  data() {
    return {
      map: null,
      markers: [],
      mapView: 'turnout'
    }
  },
  computed: {
    ...mapGetters('stats', ['boothTurnout'])
  },
  mounted() {
    this.initMap()
  },
  beforeDestroy() {
    if (this.map) {
      this.map.remove()
    }
  },
  watch: {
    boothTurnout: {
      handler() {
        this.updateMarkers()
      },
      deep: true
    },
    mapView() {
      this.updateMarkers()
    }
  },
  methods: {
    initMap() {
      
      this.map = L.map('map').setView([28.6139, 77.2090], 11)
      
      
      L.tileLayer('https://api.mapbox.com/styles/v1/mapbox/streets-v11/tiles/{z}/{x}/{y}?access_token=YOUR_MAP_API_KEY', {
        attribution: 'Map data &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, Imagery © <a href="https://www.mapbox.com/">Mapbox</a>',
        maxZoom: 18,
        id: 'mapbox/streets-v11', 
        tileSize: 512,
        zoomOffset: -1
      }).addTo(this.map)
      
      this.updateMarkers()
    },
    
    updateMarkers() {
      if (!this.map || !this.boothTurnout.length) return
      
      
      this.markers.forEach(marker => {
        this.map.removeLayer(marker)
      })
      this.markers = []
      
      
      this.boothTurnout.forEach(booth => {
       
        const lat = 28.6139 + (Math.random() - 0.5) * 0.2
        const lng = 77.2090 + (Math.random() - 0.5) * 0.2
        
        const marker = L.marker([lat, lng])
        
        if (this.mapView === 'turnout') {
          
          const color = this.getTurnoutColor(booth.turnoutPercentage)
          marker.setIcon(this.createColoredIcon(color))
          
          marker.bindPopup(`
            <div>
              <h4>${booth.boothName}</h4>
              <p><strong>Booth #:</strong> ${booth.boothNumber}</p>
              <p><strong>Turnout:</strong> ${booth.turnoutPercentage.toFixed(1)}%</p>
              <p><strong>Voted:</strong> ${booth.votedCount}/${booth.totalVoters}</p>
            </div>
          `)
        } else {
         
          const hasAlerts = Math.random() > 0.8
          const color = hasAlerts ? 'red' : 'green'
          marker.setIcon(this.createColoredIcon(color))
          
          marker.bindPopup(`
            <div>
              <h4>${booth.boothName}</h4>
              <p><strong>Booth #:</strong> ${booth.boothNumber}</p>
              <p><strong>Status:</strong> ${hasAlerts ? 'Has Alerts' : 'Normal'}</p>
            </div>
          `)
        }
        
        marker.addTo(this.map)
        this.markers.push(marker)
      })
    },
    
    getTurnoutColor(percentage) {
      if (percentage >= 70) return 'green'
      if (percentage >= 50) return 'orange'
      return 'red'
    },
    
    createColoredIcon(color) {
      return L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          background-color: ${color};
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        "></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      })
    }
  }
}
</script>

<style>
.custom-marker {
  background: transparent !important;
  border: none !important;
}
</style>

import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { HeaderComponent } from './shared/reusable/header/header.component';
import { FooterComponent } from './shared/reusable/footer/footer.component';
import { ShopcategoriesComponent } from './pages/shops/shopcategories/shopcategories.component';
import { ProductdetailsComponent } from './pages/shops/productdetails/productdetails.component';
import { ProductcheckoutComponent } from './pages/shops/productcheckout/productcheckout.component';
import { ShoppingcartComponent } from './pages/shops/shoppingcart/shoppingcart.component';
import { ConfirmationComponent } from './pages/shops/confirmation/confirmation.component';
import { BlogComponent } from './pages/blog/blog/blog.component';
import { BlogdetailsComponent } from './pages/blog/blogdetails/blogdetails.component';
import { LoginComponent } from './pages/login/login.component';
import { TrackorderComponent } from './pages/trackorder/trackorder.component';
import { ElementComponent } from './pages/element/element.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutusComponent } from './pages/aboutus/aboutus.component';
import { PPeComponent } from './pages/ppe/ppe.component';
import { BybrandsComponent } from './pages/ppe/bybrands/bybrands.component';
import { SafetyjoggersComponent } from './pages/ppe/bybrands/safetyjoggers/safetyjoggers.component';
import { PortwestComponent } from './pages/ppe/bybrands/portwest/portwest.component';
import { DickiesComponent } from './pages/ppe/bybrands/dickies/dickies.component';
import { RedwingsComponent } from './pages/ppe/bybrands/redwings/redwings.component';
import { BetaComponent } from './pages/ppe/bybrands/beta/beta.component';
import { SupersteelComponent } from './pages/ppe/bybrands/supersteel/supersteel.component';
import { PowertoolsComponent } from './pages/powertools/powertools.component';
import { DrillsComponent } from './pages/powertools/bycategories/drills/drills.component';
import { GrindersComponent } from './pages/powertools/bycategories/grinders/grinders.component';
import { SawsComponent } from './pages/powertools/bycategories/saws/saws.component';
import { SandersComponent } from './pages/powertools/bycategories/sanders/sanders.component';
import { ImpactwrenchesComponent } from './pages/powertools/bycategories/impactwrenches/impactwrenches.component';
import { HeatgunsComponent } from './pages/powertools/bycategories/heatguns/heatguns.component';
import { CuttingmachinesComponent } from './pages/powertools/bycategories/cuttingmachines/cuttingmachines.component';
import { MixersComponent } from './pages/powertools/bycategories/mixers/mixers.component';
import { IngcoComponent } from './pages/powertools/bybrands/ingco/ingco.component';
import { MaxmechComponent } from './pages/powertools/bybrands/maxmech/maxmech.component';
import { TotalComponent } from './pages/powertools/bybrands/total/total.component';
import { MakitaComponent } from './pages/powertools/bybrands/makita/makita.component';
import { BoschComponent } from './pages/powertools/bybrands/bosch/bosch.component';
import { StanleyComponent } from './pages/powertools/bybrands/stanley/stanley.component';
import { SealantadhesiveComponent } from './pages/sealantadhesive/sealantadhesive.component';
import { SiliconesealantsComponent } from './pages/sealantadhesive/siliconesealants/siliconesealants.component';
import { PufoamsealantsComponent } from './pages/sealantadhesive/pufoamsealants/pufoamsealants.component';
import { EpoxyadhesivesComponent } from './pages/sealantadhesive/epoxyadhesives/epoxyadhesives.component';
import { ConstructionadhesivesComponent } from './pages/sealantadhesive/constructionadhesives/constructionadhesives.component';
import { WoodgluesComponent } from './pages/sealantadhesive/woodglues/woodglues.component';
import { TilesadhesivesComponent } from './pages/sealantadhesive/tilesadhesives/tilesadhesives.component';
import { ContactadhesivesComponent } from './pages/sealantadhesive/contactadhesives/contactadhesives.component';
import { DewaltComponent } from './pages/powertools/bybrands/dewalt/dewalt.component';
import { TrafficconesComponent } from './pages/safety_traffic/trafficsafety/trafficcones/trafficcones.component';
import { RoadbarriersComponent } from './pages/safety_traffic/trafficsafety/roadbarriers/roadbarriers.component';
import { WarningsignsComponent } from './pages/safety_traffic/trafficsafety/warningsigns/warningsigns.component';
import { SpeedbumpsComponent } from './pages/safety_traffic/trafficsafety/speedbumps/speedbumps.component';
import { CautionsignsComponent } from './pages/safety_traffic/trafficsafety/cautionsigns/cautionsigns.component';
import { FiresafetyComponent } from './pages/safety_traffic/firesafety/firesafety.component';
import { TrafficsafetyComponent } from './pages/safety_traffic/trafficsafety/trafficsafety.component';
import { SafetyvestsComponent } from './pages/safety_traffic/trafficsafety/safetyvests/safetyvests.component';
import { WheelchocksComponent } from './pages/safety_traffic/trafficsafety/wheelchocks/wheelchocks.component';
import { FireextinguishersComponent } from './pages/safety_traffic/firesafety/fireextinguishers/fireextinguishers.component';
import { FireblanketsComponent } from './pages/safety_traffic/firesafety/fireblankets/fireblankets.component';
import { SmokeFirealarmsComponent } from './pages/safety_traffic/firesafety/smoke-firealarms/smoke-firealarms.component';

import { WorkshopgarageComponent } from './pages/workshopgarage/workshopgarage.component';
import { WorkbenchesComponent } from './pages/workshopgarage/workbenches/workbenches.component';
import { AircompressorsComponent } from './pages/workshopgarage/aircompressors/aircompressors.component';
import { PowerextensionandreelsComponent } from './pages/workshopgarage/powerextensionandreels/powerextensionandreels.component';
import { ToolssetComponent } from './pages/workshopgarage/toolsset/toolsset.component';
import { StepladdersComponent } from './pages/workshopgarage/ladders/stepladders/stepladders.component';
import { ExtensionladdersComponent } from './pages/workshopgarage/ladders/extensionladders/extensionladders.component';
import { FoldingladdersComponent } from './pages/workshopgarage/ladders/foldingladders/foldingladders.component';
import { LaddersComponent } from './pages/workshopgarage/ladders/ladders.component';
import { FueltestingandmeasuringComponent } from './pages/measuringandtesting/fueltestingandmeasuring/fueltestingandmeasuring.component';
import { MeasuringandtestingComponent } from './pages/measuringandtesting/measuringandtesting.component';
import { FuelmetersComponent } from './pages/measuringandtesting/fueltestingandmeasuring/fuelmeters/fuelmeters.component';
import { HydrometersComponent } from './pages/measuringandtesting/fueltestingandmeasuring/hydrometers/hydrometers.component';
import { FlowmetersComponent } from './pages/measuringandtesting/fueltestingandmeasuring/flowmeters/flowmeters.component';
import { FueltestingkitsComponent } from './pages/measuringandtesting/fueltestingandmeasuring/fueltestingkits/fueltestingkits.component';
import { ThermometersComponent } from './pages/measuringandtesting/fueltestingandmeasuring/thermometers/thermometers.component';
import { MeasuringcansComponent } from './pages/measuringandtesting/fueltestingandmeasuring/measuringcans/measuringcans.component';
import { PasteComponent } from './pages/measuringandtesting/fueltestingandmeasuring/paste/paste.component';
import { MeasuringcylindersComponent } from './pages/measuringandtesting/fueltestingandmeasuring/measuringcylinders/measuringcylinders.component';
import { GeneralmeasuringinstrumentsComponent } from './pages/measuringandtesting/generalmeasuringinstruments/generalmeasuringinstruments.component';
import { MeasuringtapesComponent } from './pages/measuringandtesting/generalmeasuringinstruments/measuringtapes/measuringtapes.component';
import { MultimetersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/multimeters/multimeters.component';
import { ClampmetersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/clampmeters/clampmeters.component';
import { LeveltoolsComponent } from './pages/measuringandtesting/leveltools/leveltools.component';
import { SpiritlevelsComponent } from './pages/measuringandtesting/leveltools/spiritlevels/spiritlevels.component';
import { DumpinglevelsComponent } from './pages/measuringandtesting/leveltools/dumpinglevels/dumpinglevels.component';
import { SurveytripodsComponent } from './pages/measuringandtesting/leveltools/surveytripods/surveytripods.component';
import { LaserlevelsComponent } from './pages/measuringandtesting/leveltools/laserlevels/laserlevels.component';
import { CalipersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/calipers/calipers.component';
import { DigitalcalipersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/calipers/digitalcalipers/digitalcalipers.component';
import { HandtoolsandaccessoriesComponent } from './pages/handtoolsandaccessories/handtoolsandaccessories.component';
import { ConstructionequipmentComponent } from './pages/constructionequipment/constructionequipment.component';
import { ConcretemixersComponent } from './pages/constructionequipment/concretemixers/concretemixers.component';
import { WheelbarrowsComponent } from './pages/constructionequipment/wheelbarrows/wheelbarrows.component';
import { CompactorsComponent } from './pages/constructionequipment/compactors/compactors.component';
import { ConcretevibratorsComponent } from './pages/constructionequipment/concretevibrators/concretevibrators.component';
import { ConstructionsafetygearComponent } from './pages/constructionequipment/constructionsafetygear/constructionsafetygear.component';
import { ThreeMComponent } from './pages/ppe/bybrands/three-m/three-m.component';
import { MsaComponent } from './pages/ppe/bybrands/msa/msa.component';
import { UvexComponent } from './pages/ppe/bybrands/uvex/uvex.component';
import { CordeddrillsComponent } from './pages/powertools/bycategories/drills/cordeddrills/cordeddrills.component';
import { CordlessdrillsanddriversComponent } from './pages/powertools/bycategories/drills/cordlessdrillsanddrivers/cordlessdrillsanddrivers.component';
import { RotaryhammerdrillsComponent } from './pages/powertools/bycategories/drills/rotaryhammerdrills/rotaryhammerdrills.component';
import { DrillpressesComponent } from './pages/powertools/bycategories/drills/drillpresses/drillpresses.component';
import { MagneticdrillsComponent } from './pages/powertools/bycategories/drills/magneticdrills/magneticdrills.component';
import { CoredrillsComponent } from './pages/powertools/bycategories/drills/coredrills/coredrills.component';
import { AnglegrindersComponent } from './pages/powertools/bycategories/grinders/anglegrinders/anglegrinders.component';
import { BenchgrindersComponent } from './pages/powertools/bycategories/grinders/benchgrinders/benchgrinders.component';
import { DiegrindersComponent } from './pages/powertools/bycategories/grinders/diegrinders/diegrinders.component';
import { MinigrindersComponent } from './pages/powertools/bycategories/grinders/minigrinders/minigrinders.component';
import { CircularsawsComponent } from './pages/powertools/bycategories/saws/circularsaws/circularsaws.component';
import { JigsawsComponent } from './pages/powertools/bycategories/saws/jigsaws/jigsaws.component';
import { TablesawsComponent } from './pages/powertools/bycategories/saws/tablesaws/tablesaws.component';
import { MitresawsComponent } from './pages/powertools/bycategories/saws/mitresaws/mitresaws.component';
import { ChainsawsComponent } from './pages/powertools/bycategories/saws/chainsaws/chainsaws.component';
import { BandsawsComponent } from './pages/powertools/bycategories/saws/bandsaws/bandsaws.component';
import { CordlessimpactwrenchesComponent } from './pages/powertools/bycategories/impactwrenches/cordlessimpactwrenches/cordlessimpactwrenches.component';
import { ElectricimpactwrenchesComponent } from './pages/powertools/bycategories/impactwrenches/electricimpactwrenches/electricimpactwrenches.component';
import { PnuematicComponent } from './pages/powertools/bycategories/impactwrenches/pnuematic/pnuematic.component';
import { BlowersComponent } from './pages/powertools/bycategories/blowers/blowers.component';
import { CordlessblowersComponent } from './pages/powertools/bycategories/blowers/cordlessblowers/cordlessblowers.component';
import { ElectricblowersComponent } from './pages/powertools/bycategories/blowers/electricblowers/electricblowers.component';
import { GasolineblowersComponent } from './pages/powertools/bycategories/blowers/gasolineblowers/gasolineblowers.component';
import { BagcloserComponent } from './pages/powertools/bycategories/bagcloser/bagcloser.component';
import { NailersComponent } from './pages/powertools/bycategories/nailers/nailers.component';
import { GunsandtrimmersComponent } from './pages/powertools/bycategories/gunsandtrimmers/gunsandtrimmers.component';
import { ImpulsesealersComponent } from './pages/powertools/bycategories/impulsesealers/impulsesealers.component';
import { PlanersComponent } from './pages/powertools/bycategories/planers/planers.component';
import { PprComponent } from './pages/powertools/bycategories/ppr/ppr.component';
import { RoutersComponent } from './pages/powertools/bycategories/routers/routers.component';
import { EdgebandingmachinesComponent } from './pages/powertools/bycategories/edgebandingmachines/edgebandingmachines.component';
import { GreasegunsComponent } from './pages/powertools/bycategories/greaseguns/greaseguns.component';
import { CombokitsComponent } from './pages/powertools/bycategories/combokits/combokits.component';
import { WaterproofsealantsComponent } from './pages/sealantadhesive/waterproofsealants/waterproofsealants.component';
import { SpraypaintsComponent } from './pages/sealantadhesive/spraypaints/spraypaints.component';
import { FirehoseComponent } from './pages/safety_traffic/firesafety/firehose/firehose.component';
import { FirehosecabinetComponent } from './pages/safety_traffic/firesafety/firehosecabinet/firehosecabinet.component';
import { InspectionmirrorsComponent } from './pages/safety_traffic/trafficsafety/inspectionmirrors/inspectionmirrors.component';
import { ConvexmirrorsComponent } from './pages/safety_traffic/trafficsafety/convexmirrors/convexmirrors.component';
import { CautiontapesComponent } from './pages/safety_traffic/trafficsafety/cautiontapes/cautiontapes.component';
import { ReflectorsComponent } from './pages/safety_traffic/trafficsafety/reflectors/reflectors.component';
import { CarcreepersComponent } from './pages/workshopgarage/carcreepers/carcreepers.component';
import { TestingbucketsComponent } from './pages/workshopgarage/testingbuckets/testingbuckets.component';
import { RotarypumpsComponent } from './pages/workshopgarage/rotarypumps/rotarypumps.component';
import { WheelserviceequipmentComponent } from './pages/workshopgarage/wheelserviceequipment/wheelserviceequipment.component';
import { WheelbalancersComponent } from './pages/workshopgarage/wheelserviceequipment/wheelbalancers/wheelbalancers.component';
import { WheelockersComponent } from './pages/workshopgarage/wheelserviceequipment/wheelockers/wheelockers.component';
import { TirechangesComponent } from './pages/workshopgarage/wheelserviceequipment/tirechanges/tirechanges.component';
import { WheelalignmentguagesComponent } from './pages/workshopgarage/wheelserviceequipment/wheelalignmentguages/wheelalignmentguages.component';
import { ElectricalequipmentsComponent } from './pages/electricalequipments/electricalequipments.component';
import { BatteriesComponent } from './pages/electricalequipments/batteries/batteries.component';
import { BatterychargersComponent } from './pages/electricalequipments/batterychargers/batterychargers.component';
import { GeneratorsComponent } from './pages/electricalequipments/generators/generators.component';
import { BagclosersComponent } from './pages/electricalequipments/bagclosers/bagclosers.component';
import { AutocompressorsComponent } from './pages/electricalequipments/autocompressors/autocompressors.component';
import { ExtensioncablewiresComponent } from './pages/electricalequipments/extensioncablewires/extensioncablewires.component';
import { PlasmacuttersComponent } from './pages/electricalequipments/plasmacutters/plasmacutters.component';
import { WeldingmachinesComponent } from './pages/electricalequipments/weldingmachines/weldingmachines.component';
import { TigweldingmachinesComponent } from './pages/electricalequipments/weldingmachines/tigweldingmachines/tigweldingmachines.component';
import { MmaweldingmachinesComponent } from './pages/electricalequipments/weldingmachines/mmaweldingmachines/mmaweldingmachines.component';
import { MigweldingmachinesComponent } from './pages/electricalequipments/weldingmachines/migweldingmachines/migweldingmachines.component';
import { WeldingaccessoriesComponent } from './pages/electricalequipments/weldingmachines/weldingaccessories/weldingaccessories.component';
import { FuelanddesielkitsComponent } from './pages/measuringandtesting/fueltestingandmeasuring/fuelanddesielkits/fuelanddesielkits.component';
import { LpgcountingmetersComponent } from './pages/measuringandtesting/fueltestingandmeasuring/lpgcountingmeters/lpgcountingmeters.component';
import { DialindicatorsComponent } from './pages/measuringandtesting/generalmeasuringinstruments/dialindicators/dialindicators.component';
import { GuagesComponent } from './pages/measuringandtesting/generalmeasuringinstruments/guages/guages.component';
import { MeasuringwheelsComponent } from './pages/measuringandtesting/generalmeasuringinstruments/measuringwheels/measuringwheels.component';
import { LaserdistancemetersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/laserdistancemeters/laserdistancemeters.component';
import { MetersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/meters/meters.component';
import { BatterytestersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/batterytesters/batterytesters.component';
import { WaterandlabtestersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/waterandlabtesters/waterandlabtesters.component';
import { WatertestersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/waterandlabtesters/watertesters/watertesters.component';
import { PhmetersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/waterandlabtesters/phmeters/phmeters.component';
import { ConcretemetersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/waterandlabtesters/concretemeters/concretemeters.component';
import { MoisturetestersComponent } from './pages/measuringandtesting/generalmeasuringinstruments/waterandlabtesters/moisturetesters/moisturetesters.component';
import { MeasuringscalesComponent } from './pages/measuringandtesting/measuringscales/measuringscales.component';
import { DigitalscalesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/digitalscales.component';
import { AnaloguescalesComponent } from './pages/measuringandtesting/measuringscales/analoguescales/analoguescales.component';
import { PowertrowelsComponent } from './pages/constructionequipment/powertrowels/powertrowels.component';
import { RopesComponent } from './pages/constructionequipment/ropes/ropes.component';
import { PokerhosesComponent } from './pages/constructionequipment/pokerhoses/pokerhoses.component';
import { RodbendersComponent } from './pages/constructionequipment/rodbenders/rodbenders.component';
import { SteelbarcuttingmachinesComponent } from './pages/constructionequipment/steelbarcuttingmachines/steelbarcuttingmachines.component';
import { PumpingmachinesComponent } from './pages/pumpingmachines/pumpingmachines.component';
import { WaterpumpsComponent } from './pages/pumpingmachines/waterpumps/waterpumps.component';
import { SubmersiblepumpsComponent } from './pages/pumpingmachines/submersiblepumps/submersiblepumps.component';
import { FueltransferpumpsComponent } from './pages/pumpingmachines/fueltransferpumps/fueltransferpumps.component';
import { PressurepumpsComponent } from './pages/pumpingmachines/pressurepumps/pressurepumps.component';
import { CleaningandgardensuppliesComponent } from './pages/cleaningandgardensupplies/cleaningandgardensupplies.component';
import { PressurewashersComponent } from './pages/cleaningandgardensupplies/pressurewashers/pressurewashers.component';
import { BycategoryComponent } from './pages/cleaningandgardensupplies/pressurewashers/bycategory/bycategory.component';
import { ElectricpressurewashersComponent } from './pages/cleaningandgardensupplies/pressurewashers/bycategory/electricpressurewashers/electricpressurewashers.component';
import { PetrolpressureswashersComponent } from './pages/cleaningandgardensupplies/pressurewashers/bycategory/petrolpressureswashers/petrolpressureswashers.component';
import { IndustrialpressurewashersComponent } from './pages/cleaningandgardensupplies/pressurewashers/bycategory/industrialpressurewashers/industrialpressurewashers.component';
import { CordlesspressurewashersComponent } from './pages/cleaningandgardensupplies/pressurewashers/bycategory/cordlesspressurewashers/cordlesspressurewashers.component';
import { KarcherComponent } from './pages/cleaningandgardensupplies/pressurewashers/bybrands/karcher/karcher.component';
import { AccessoriesComponent } from './pages/cleaningandgardensupplies/pressurewashers/accessories/accessories.component';
import { HoseComponent } from './pages/cleaningandgardensupplies/hose/hose.component';
import { WaterhoseComponent } from './pages/cleaningandgardensupplies/hose/waterhose/waterhose.component';
import { PressurehoseComponent } from './pages/cleaningandgardensupplies/hose/pressurehose/pressurehose.component';
import { PumphoseComponent } from './pages/cleaningandgardensupplies/hose/pumphose/pumphose.component';
import { HoseaccessoriesComponent } from './pages/cleaningandgardensupplies/hose/hoseaccessories/hoseaccessories.component';
import { VacuumcleanersComponent } from './pages/cleaningandgardensupplies/vacuumcleaners/vacuumcleaners.component';
import { CyclonevacuumcleanersComponent } from './pages/cleaningandgardensupplies/vacuumcleaners/bycategory/cyclonevacuumcleaners/cyclonevacuumcleaners.component';
import { WetanddryvacuumcleanersComponent } from './pages/cleaningandgardensupplies/vacuumcleaners/bycategory/wetanddryvacuumcleaners/wetanddryvacuumcleaners.component';
import { CommercialvacummcleanersComponent } from './pages/cleaningandgardensupplies/vacuumcleaners/bycategory/commercialvacummcleaners/commercialvacummcleaners.component';
import { LawnmowersComponent } from './pages/cleaningandgardensupplies/lawnmowers/lawnmowers.component';
import { HandpushComponent } from './pages/cleaningandgardensupplies/lawnmowers/bycategory/handpush/handpush.component';
import { SelfpropelledComponent } from './pages/cleaningandgardensupplies/lawnmowers/bycategory/selfpropelled/selfpropelled.component';
import { ElectricComponent } from './pages/cleaningandgardensupplies/lawnmowers/bycategory/electric/electric.component';
import { PrincegardenComponent } from './pages/cleaningandgardensupplies/lawnmowers/bybrands/princegarden/princegarden.component';
import { BrushcuttersComponent } from './pages/cleaningandgardensupplies/brushcutters/brushcutters.component';
import { GasolinebrushcuttersComponent } from './pages/cleaningandgardensupplies/brushcutters/bycategory/gasolinebrushcutters/gasolinebrushcutters.component';
import { CordlessbruschcuttersComponent } from './pages/cleaningandgardensupplies/brushcutters/bycategory/cordlessbruschcutters/cordlessbruschcutters.component';
import { FarmequipmentsComponent } from './pages/farmequipments/farmequipments.component';
import { FarmtoolsComponent } from './pages/farmequipments/farmtools/farmtools.component';
import { DesielgeneratorsComponent } from './pages/electricalequipments/generators/desielgenerators/desielgenerators.component';
import { InvertergeneratorsComponent } from './pages/electricalequipments/generators/invertergenerators/invertergenerators.component';
import { PetrolgeneratorsComponent } from './pages/electricalequipments/generators/petrolgenerators/petrolgenerators.component';
import { CablewiresandboostersComponent } from './pages/electricalequipments/cablewiresandboosters/cablewiresandboosters.component';
import { CategoryComponent } from './pages/handtoolsandaccessories/category/category.component';
import { ChiselsandpunchesComponent } from './pages/handtoolsandaccessories/category/chiselsandpunches/chiselsandpunches.component';
import { PliersandcuttersComponent } from './pages/handtoolsandaccessories/category/pliersandcutters/pliersandcutters.component';
import { SocketsandratchetsComponent } from './pages/handtoolsandaccessories/category/socketsandratchets/socketsandratchets.component';
import { SpannersandwrenchesComponent } from './pages/handtoolsandaccessories/category/spannersandwrenches/spannersandwrenches.component';
import { TilescutterComponent } from './pages/handtoolsandaccessories/category/tilescutter/tilescutter.component';
import { ToolsbagsComponent } from './pages/handtoolsandaccessories/category/toolsbags/toolsbags.component';
import { ToolboxesComponent } from './pages/handtoolsandaccessories/category/toolboxes/toolboxes.component';
import { UtilityknicesandbladesComponent } from './pages/handtoolsandaccessories/category/utilityknicesandblades/utilityknicesandblades.component';
import { HandtoolsaccessoriesComponent } from './pages/handtoolsandaccessories/category/handtoolsaccessories/handtoolsaccessories.component';
import { ScrewdriverbitsComponent } from './pages/handtoolsandaccessories/category/handtoolsaccessories/screwdriverbits/screwdriverbits.component';
import { ScrewdriversComponent } from './pages/handtoolsandaccessories/category/screwdrivers/screwdrivers.component';
import { AllenkeysComponent } from './pages/handtoolsandaccessories/category/handtoolsaccessories/allenkeys/allenkeys.component';
import { HandglovesComponent } from './pages/ppe/bycategory/handgloves/handgloves.component';
import { SafetyhelmetsandlayardsComponent } from './pages/ppe/bycategory/safetyhelmetsandlayards/safetyhelmetsandlayards.component';
import { SafetybootsComponent } from './pages/ppe/bycategory/safetyboots/safetyboots.component';
import { SpillkitsComponent } from './pages/ppe/bycategory/spillkits/spillkits.component';
import { ClothingComponent } from './pages/ppe/bycategory/clothing/clothing.component';
import { CoverallsComponent } from './pages/ppe/bycategory/clothing/coveralls/coveralls.component';
import { ReflectivevestsComponent } from './pages/ppe/bycategory/clothing/reflectivevests/reflectivevests.component';
import { FireresistantwearsComponent } from './pages/ppe/bycategory/clothing/fireresistantwears/fireresistantwears.component';
import { RespiratoryandhearingComponent } from './pages/ppe/bycategory/respiratoryandhearing/respiratoryandhearing.component';
import { LifebuoyComponent } from './pages/ppe/bycategory/lifesavingequipments/lifebuoy/lifebuoy.component';
import { DemolitionbreakersComponent } from './pages/powertools/bycategories/jackhammers/demolitionbreakers/demolitionbreakers.component';
import { JackhammersComponent } from './pages/powertools/bycategories/jackhammers/jackhammers.component';
import { PneumaticjackhammersComponent } from './pages/powertools/bycategories/jackhammers/pneumaticjackhammers/pneumaticjackhammers.component';
import { PolishersComponent } from './pages/powertools/bycategories/polishers/polishers.component';
import { SpraygunsComponent } from './pages/powertools/bycategories/sprayguns/sprayguns.component';
import { TrimmersComponent } from './pages/powertools/bycategories/trimmers/trimmers.component';
import { WallchasersComponent } from './pages/powertools/bycategories/wallchasers/wallchasers.component';
import { ArcweldingmachinesComponent } from './pages/electricalequipments/weldingmachines/arcweldingmachines/arcweldingmachines.component';
import { BearingpullersComponent } from './pages/handtoolsandaccessories/category/bearingpullers/bearingpullers.component';
import { ScrubbersandsweepersComponent } from './pages/cleaningandgardensupplies/scrubbersandsweepers/scrubbersandsweepers.component';
import { JumpingrammersComponent } from './pages/constructionequipment/jumpingrammers/jumpingrammers.component';
import { DrumtrucksComponent } from './pages/constructionequipment/drumtrucks/drumtrucks.component';
import { VacuumpumpsComponent } from './pages/pumpingmachines/vacuumpumps/vacuumpumps.component';
import { SpringbalancesComponent } from './pages/measuringandtesting/measuringscales/analoguescales/springbalances/springbalances.component';
import { BeambalancesComponent } from './pages/measuringandtesting/measuringscales/analoguescales/beambalances/beambalances.component';
import { MechanicalplatformscalesComponent } from './pages/measuringandtesting/measuringscales/analoguescales/mechanicalplatformscales/mechanicalplatformscales.component';
import { PlatformscalesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/platformscales/platformscales.component';
import { CranesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/cranes/cranes.component';
import { HangingscalesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/hangingscales/hangingscales.component';
import { AnalyticalbalancesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/analyticalbalances/analyticalbalances.component';
import { BathroomscalesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/bathroomscales/bathroomscales.component';
import { KitchenscalesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/kitchenscales/kitchenscales.component';
import { WeighbridgesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/weighbridges/weighbridges.component';
import { PocketscalesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/pocketscales/pocketscales.component';
import { PricingscalesComponent } from './pages/measuringandtesting/measuringscales/digitalscales/pricingscales/pricingscales.component';
import { GasdetectorsComponent } from './pages/ppe/bycategory/gasdetectors/gasdetectors.component';
import { DisposablesComponent } from './pages/ppe/bycategory/clothing/disposables/disposables.component';
import { CleaningaccessoriesComponent } from './pages/cleaningandgardensupplies/cleaningaccessories/cleaningaccessories.component';
import { LiftingComponent } from './pages/workshopgarage/lifting/lifting.component';
import { PalletstackersComponent } from './pages/workshopgarage/lifting/palletstackers/palletstackers.component';
import { TrolleysComponent } from './pages/workshopgarage/lifting/trolleys/trolleys.component';
import { PalletetrucksComponent } from './pages/workshopgarage/lifting/palletetrucks/palletetrucks.component';
import { LiftingbeltsComponent } from './pages/workshopgarage/lifting/liftingbelts/liftingbelts.component';
import { EnginecranesComponent } from './pages/workshopgarage/lifting/enginecranes/enginecranes.component';
import { DrumhandlingequimentsComponent } from './pages/workshopgarage/lifting/drumhandlingequiments/drumhandlingequiments.component';
import { ChainblocksandhoistsComponent } from './pages/workshopgarage/lifting/chainblocksandhoists/chainblocksandhoists.component';
import { JackandliftsComponent } from './pages/workshopgarage/lifting/jackandlifts/jackandlifts.component';
import { RouterModule } from '@angular/router';
import { EdonComponent } from './pages/powertools/bybrands/edon/edon.component';
import { SecurityandsurveillanceComponent } from './pages/ppe/bycategory/securityandsurveillance/securityandsurveillance.component';
import { StanchionsComponent } from './pages/ppe/bycategory/securityandsurveillance/stanchions/stanchions.component';
import { SecuritygearsComponent } from './pages/ppe/bycategory/securityandsurveillance/securitygears/securitygears.component';




@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    ShopcategoriesComponent,
    ProductdetailsComponent,
    ProductcheckoutComponent,
    ShoppingcartComponent,
    ConfirmationComponent,
    BlogComponent,
    BlogdetailsComponent,
    LoginComponent,
    TrackorderComponent,
    ElementComponent,
    ContactComponent,
    AboutusComponent,
    PPeComponent,
    BybrandsComponent,
    SafetyjoggersComponent,
    PortwestComponent,
    DickiesComponent,
    RedwingsComponent,
    BetaComponent,
    SupersteelComponent,
    PowertoolsComponent,
    DrillsComponent,
    GrindersComponent,
    SawsComponent,
    SandersComponent,
    ImpactwrenchesComponent,
    HeatgunsComponent,
    CuttingmachinesComponent,
    MixersComponent,
    IngcoComponent,
    MaxmechComponent,
    TotalComponent,
    MakitaComponent,
    BoschComponent,
    StanleyComponent,
    SealantadhesiveComponent,
    SiliconesealantsComponent,
    PufoamsealantsComponent,
    EpoxyadhesivesComponent,
    ConstructionadhesivesComponent,
    WoodgluesComponent,
    TilesadhesivesComponent,
    ContactadhesivesComponent,
    DewaltComponent,
    TrafficconesComponent,
    RoadbarriersComponent,
    WarningsignsComponent,
    SpeedbumpsComponent,
    CautionsignsComponent,
    FiresafetyComponent,
    TrafficsafetyComponent,
    SafetyvestsComponent,
    WheelchocksComponent,
    FireextinguishersComponent,
    FireblanketsComponent,
    SmokeFirealarmsComponent,
    WorkshopgarageComponent,
    WorkbenchesComponent,
    AircompressorsComponent,
    PowerextensionandreelsComponent,
    ToolssetComponent,
    StepladdersComponent,
    ExtensionladdersComponent,
    FoldingladdersComponent,
    LaddersComponent,
    FueltestingandmeasuringComponent,
    MeasuringandtestingComponent,
    FuelmetersComponent,
    HydrometersComponent,
    FlowmetersComponent,
    FueltestingkitsComponent,
    ThermometersComponent,
    MeasuringcansComponent,
    PasteComponent,
    MeasuringcylindersComponent,
    GeneralmeasuringinstrumentsComponent,
    MeasuringtapesComponent,
    MultimetersComponent,
    ClampmetersComponent,
    LeveltoolsComponent,
    SpiritlevelsComponent,
    DumpinglevelsComponent,
    SurveytripodsComponent,
    LaserlevelsComponent,
    CalipersComponent,
    DigitalcalipersComponent,
    HandtoolsandaccessoriesComponent,
    ConstructionequipmentComponent,
    ConcretemixersComponent,
    WheelbarrowsComponent,
    CompactorsComponent,
    ConcretevibratorsComponent,
    ConstructionsafetygearComponent,
    ThreeMComponent,
    MsaComponent,
    UvexComponent,
    CordeddrillsComponent,
    CordlessdrillsanddriversComponent,
    RotaryhammerdrillsComponent,
    DrillpressesComponent,
    MagneticdrillsComponent,
    CoredrillsComponent,
    AnglegrindersComponent,
    BenchgrindersComponent,
    DiegrindersComponent,
    MinigrindersComponent,
    CircularsawsComponent,
    JigsawsComponent,
    TablesawsComponent,
    MitresawsComponent,
    ChainsawsComponent,
    BandsawsComponent,
    CordlessimpactwrenchesComponent,
    ElectricimpactwrenchesComponent,
    PnuematicComponent,
    BlowersComponent,
    CordlessblowersComponent,
    ElectricblowersComponent,
    GasolineblowersComponent,
    BagcloserComponent,
    NailersComponent,
    GunsandtrimmersComponent,
    ImpulsesealersComponent,
    PlanersComponent,
    PprComponent,
    RoutersComponent,
    EdgebandingmachinesComponent,
    GreasegunsComponent,
    CombokitsComponent,
    WaterproofsealantsComponent,
    SpraypaintsComponent,
    FirehoseComponent,
    FirehosecabinetComponent,
    InspectionmirrorsComponent,
    ConvexmirrorsComponent,
    CautiontapesComponent,
    ReflectorsComponent,
    CarcreepersComponent,
    TestingbucketsComponent,
    RotarypumpsComponent,
    WheelserviceequipmentComponent,
    WheelbalancersComponent,
    WheelockersComponent,
    TirechangesComponent,
    WheelalignmentguagesComponent,
    ElectricalequipmentsComponent,
    BatteriesComponent,
    BatterychargersComponent,
    GeneratorsComponent,
    BagclosersComponent,
    AutocompressorsComponent,
    ExtensioncablewiresComponent,
    PlasmacuttersComponent,
    WeldingmachinesComponent,
    TigweldingmachinesComponent,
    MmaweldingmachinesComponent,
    MigweldingmachinesComponent,
    WeldingaccessoriesComponent,
    FuelanddesielkitsComponent,
    LpgcountingmetersComponent,
    DialindicatorsComponent,
    GuagesComponent,
    MeasuringwheelsComponent,
    LaserdistancemetersComponent,
    MetersComponent,
    BatterytestersComponent,
    WaterandlabtestersComponent,
    WatertestersComponent,
    PhmetersComponent,
    ConcretemetersComponent,
    MoisturetestersComponent,
    MeasuringscalesComponent,
    DigitalscalesComponent,
    AnaloguescalesComponent,
    PowertrowelsComponent,
    RopesComponent,
    PokerhosesComponent,
    RodbendersComponent,
    SteelbarcuttingmachinesComponent,
    PumpingmachinesComponent,
    WaterpumpsComponent,
    SubmersiblepumpsComponent,
    FueltransferpumpsComponent,
    PressurepumpsComponent,
    CleaningandgardensuppliesComponent,
    PressurewashersComponent,
    BycategoryComponent,
    ElectricpressurewashersComponent,
    PetrolpressureswashersComponent,
    IndustrialpressurewashersComponent,
    CordlesspressurewashersComponent,
    KarcherComponent,
    AccessoriesComponent,
    HoseComponent,
    WaterhoseComponent,
    PressurehoseComponent,
    PumphoseComponent,
    HoseaccessoriesComponent,
    VacuumcleanersComponent,
    CyclonevacuumcleanersComponent,
    WetanddryvacuumcleanersComponent,
    CommercialvacummcleanersComponent,
    LawnmowersComponent,
    HandpushComponent,
    SelfpropelledComponent,
    ElectricComponent,
    PrincegardenComponent,
    BrushcuttersComponent,
    GasolinebrushcuttersComponent,
    CordlessbruschcuttersComponent,
    FarmequipmentsComponent,
    FarmtoolsComponent,
    DesielgeneratorsComponent,
    InvertergeneratorsComponent,
    PetrolgeneratorsComponent,
    CablewiresandboostersComponent,
    CategoryComponent,
    ChiselsandpunchesComponent,
    PliersandcuttersComponent,
    SocketsandratchetsComponent,
    SpannersandwrenchesComponent,
    TilescutterComponent,
    ToolsbagsComponent,
    ToolboxesComponent,
    UtilityknicesandbladesComponent,
    HandtoolsaccessoriesComponent,
    ScrewdriverbitsComponent,
    ScrewdriversComponent,
    AllenkeysComponent,
    HandglovesComponent,
    SafetyhelmetsandlayardsComponent,
    SafetybootsComponent,
    SpillkitsComponent,
    ClothingComponent,
    CoverallsComponent,
    ReflectivevestsComponent,
    FireresistantwearsComponent,
    RespiratoryandhearingComponent,
    LifebuoyComponent,
    DemolitionbreakersComponent,
    JackhammersComponent,
    PneumaticjackhammersComponent,
    PolishersComponent,
    SpraygunsComponent,
    TrimmersComponent,
    WallchasersComponent,
    ArcweldingmachinesComponent,
    BearingpullersComponent,
    ScrubbersandsweepersComponent,
    JumpingrammersComponent,
    DrumtrucksComponent,
    VacuumpumpsComponent,
    SpringbalancesComponent,
    BeambalancesComponent,
    MechanicalplatformscalesComponent,
    PlatformscalesComponent,
    CranesComponent,
    HangingscalesComponent,
    AnalyticalbalancesComponent,
    BathroomscalesComponent,
    KitchenscalesComponent,
    WeighbridgesComponent,
    PocketscalesComponent,
    PricingscalesComponent,
    GasdetectorsComponent,
    DisposablesComponent,
    CleaningaccessoriesComponent,
    LiftingComponent,
    PalletstackersComponent,
    TrolleysComponent,
    PalletetrucksComponent,
    LiftingbeltsComponent,
    EnginecranesComponent,
    DrumhandlingequimentsComponent,
    ChainblocksandhoistsComponent,
    JackandliftsComponent,
    EdonComponent,
    SecurityandsurveillanceComponent,
    StanchionsComponent,
    SecuritygearsComponent,

  
  



 
 
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    RouterModule.forRoot([])
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
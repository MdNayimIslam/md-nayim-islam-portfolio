/* Platform-styled report screens (Google Ads, GA4, Meta Ads Manager, Meta Events Manager,
   TikTok Ads Manager, Microsoft Clarity, Google Sheets). Icons: Material Symbols (Apache-2.0).
   No official logos are used. Every function returns an HTML string. */
(function (root) {
  const ICONS = {"ad":"M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h600q24 0 42 18t18 42v600q0 24-18 42t-42 18H180Zm0-60h600v-503H180v503Z","add":"M450-450H200v-60h250v-250h60v250h250v60H510v250h-60v-250Z","addc":"M453-280h60v-166h167v-60H513v-174h-60v174H280v60h173v166Zm27.27 200q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z","admin":"m388-80-20-126q-19-7-40-19t-37-25l-118 54-93-164 108-79q-2-9-2.5-20.5T185-480q0-9 .5-20.5T188-521L80-600l93-164 118 54q16-13 37-25t40-18l20-127h184l20 126q19 7 40.5 18.5T669-710l118-54 93 164-108 77q2 10 2.5 21.5t.5 21.5q0 10-.5 21t-2.5 21l108 78-93 164-118-54q-16 13-36.5 25.5T592-206L572-80H388Zm48-60h88l14-112q33-8 62.5-25t53.5-41l106 46 40-72-94-69q4-17 6.5-33.5T715-480q0-17-2-33.5t-7-33.5l94-69-40-72-106 46q-23-26-52-43.5T538-708l-14-112h-88l-14 112q-34 7-63.5 24T306-642l-106-46-40 72 94 69q-4 17-6.5 33.5T245-480q0 17 2.5 33.5T254-413l-94 69 40 72 106-46q24 24 53.5 41t62.5 25l14 112Zm44-210q54 0 92-38t38-92q0-54-38-92t-92-38q-54 0-92 38t-38 92q0 54 38 92t92 38Zm0-130Z","ads":"M468-240q-96-5-162-74t-66-166q0-100 70-170t170-70q97 0 166 66t74 163l-63-20q-11-64-60-106.5T480-660q-75 0-127.5 52.5T300-480q0 67 42.5 116.5T449-303l19 63Zm48 158q-9 1-18 1.5t-18 .5q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 9-.5 18t-1.5 18l-58-18v-18q0-142-99-241t-241-99q-142 0-241 99t-99 241q0 142 99 241t241 99h18l18 58Zm305 22L650-231 600-80 480-480l400 120-151 50 171 171-79 79Z","apps":"M179-179q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19ZM179-433q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19ZM179-687q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Zm254 0q-19-19-19-47t19-47q19-19 47-19t47 19q19 19 19 47t-19 47q-19 19-47 19t-47-19Z","audience":"M38-160v-94q0-35 18-63.5t50-42.5q73-32 131.5-46T358-420q62 0 120 14t131 46q32 14 50.5 42.5T678-254v94H38Zm700 0v-94q0-63-32-103.5T622-423q69 8 130 23.5t99 35.5q33 19 52 47t19 63v94H738ZM250-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42Zm426 0q-42 42-108 42-11 0-24.5-1.5T519-488q24-25 36.5-61.5T568-631q0-45-12.5-79.5T519-774q11-3 24.5-5t24.5-2q66 0 108 42t42 108q0 66-42 108ZM98-220h520v-34q0-16-9.5-31T585-306q-72-32-121-43t-106-11q-57 0-106.5 11T130-306q-14 6-23 21t-9 31v34Zm324.5-346.5Q448-592 448-631t-25.5-64.5Q397-721 358-721t-64.5 25.5Q268-670 268-631t25.5 64.5Q319-541 358-541t64.5-25.5ZM358-220Zm0-411Z","billing":"M880-740v520q0 24-18 42t-42 18H140q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42ZM140-631h680v-109H140v109Zm0 129v282h680v-282H140Zm0 282v-520 520Z","bold":"M275-200v-560h228q66 0 114.5 42T666-612q0 38-21 70t-56 49v6q43 14 69.5 50t26.5 81q0 68-52.5 112T510-200H275Zm86-76h144q38 0 66-25t28-63q0-37-28-62t-66-25H361v175Zm0-247h136q35 0 60.5-23t25.5-58q0-35-25.5-58.5T497-686H361v163Z","bolt":"m393-165 279-335H492l36-286-253 366h154l-36 255Zm-73 85 40-280H160l360-520h80l-40 320h240L400-80h-80Zm154-396Z","borders":"M120-120v-720h720v720H120Zm660-60v-270H510v270h270Zm0-600H510v270h270v-270Zm-600 0v270h270v-270H180Zm0 600h270v-270H180v270Z","bot":"M147-376q-45 0-76-31.21T40-483q0-44.58 31.21-75.79Q102.42-590 147-590v-123q0-24 18-42t42-18h166q0-45 31-76t76-31q45 0 76 31.21T587-773h166q24 0 42 18t18 42v123q45 0 76 31.21T920-483q0 44.58-31.21 75.79Q857.58-376 813-376v196q0 24-18 42t-42 18H207q-24 0-42-18t-18-42v-196Zm224.5-111.74q11.5-11.73 11.5-28.5 0-16.76-11.74-28.26-11.73-11.5-28.5-11.5-16.76 0-28.26 11.74-11.5 11.73-11.5 28.5 0 16.76 11.74 28.26 11.73 11.5 28.5 11.5 16.76 0 28.26-11.74Zm274 0q11.5-11.73 11.5-28.5 0-16.76-11.74-28.26-11.73-11.5-28.5-11.5-16.76 0-28.26 11.74-11.5 11.73-11.5 28.5 0 16.76 11.74 28.26 11.73 11.5 28.5 11.5 16.76 0 28.26-11.74ZM312-285h336v-60H312v60ZM207-180h546v-533H207v533Zm273-267Z","calendar":"M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-60h65v60h340v-60h65v60h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm0-490h600v-130H180v130Zm0 0v-130 130Z","campaign":"M730-450v-60h150v60H730Zm50 290-121-90 36-48 121 90-36 48Zm-82-503-36-48 118-89 36 48-118 89ZM210-200v-160h-70q-24.75 0-42.37-17.63Q80-395.25 80-420v-120q0-24.75 17.63-42.38Q115.25-600 140-600h180l200-120v480L320-360h-50v160h-60Zm250-146v-268l-124 74H140v120h196l124 74Zm100 0v-268q27 24 43.5 58.5T620-480q0 41-16.5 75.5T560-346ZM300-480Z","cart":"M236-102.21q-21-21.21-21-51T236.21-204q21.21-21 51-21T338-203.79q21 21.21 21 51T337.79-102q-21.21 21-51 21T236-102.21Zm400 0q-21-21.21-21-51T636.21-204q21.21-21 51-21T738-203.79q21 21.21 21 51T737.79-102q-21.21 21-51 21T636-102.21ZM235-741l110 228h288l125-228H235Zm-30-60h589.07q22.97 0 34.95 21 11.98 21-.02 42L694-495q-11 19-28.56 30.5T627-453H324l-56 104h491v60H277q-42 0-60.5-28t.5-63l64-118-152-322H51v-60h117l37 79Zm140 288h288-288Z","chart":"m126-220-46-46 300-300 160 161 298-335 42 41-340 384-160-159-254 254Z","check":"m421-298 283-283-46-45-237 237-120-120-45 45 165 166Zm59 218q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z","cloud":"m412-279 230-230-40-40-189 189-100-100-41 41 140 140ZM251-160q-88 0-149.5-61.5T40-371q0-78 50-137t127-71q20-97 94-158.5T482-799q112 0 189 81.5T748-522v24q72-2 122 46.5T920-329q0 69-50 119t-119 50H251Zm0-60h500q45 0 77-32t32-77q0-45-32-77t-77-32h-63v-84q0-91-61-154t-149-63q-88 0-149.5 63T267-522h-19q-62 0-105 43.5T100-371q0 63 44 107t107 44Zm229-260Z","columns":"M120-260v-440q0-24.75 17.63-42.38Q155.25-760 180-760h600q24.75 0 42.38 17.62Q840-724.75 840-700v440q0 24.75-17.62 42.37Q804.75-200 780-200H180q-24.75 0-42.37-17.63Q120-235.25 120-260Zm60 0h160v-440H180v440Zm220 0h160v-440H400v440Zm220 0h160v-440H620v440Z","conv":"M766-120q-41 0-71.5-24.5T656-204H443q-66 0-109.5-43.5T290-357q0-66 43.5-109.5T443-510h77q41 0 67-26t26-67q0-41-26-67t-67-26H304q-9 35-39 59.5T194-612q-48 0-81-33t-33-81q0-48 33-81t81-33q41 0 71 24.5t39 59.5h216q66 0 109.5 43.5T673-603q0 66-43.5 109.5T520-450h-77q-41 0-67 26t-26 67q0 41 26 67t67 26h213q9-35 39-59.5t71-24.5q48 0 81 33t33 81q0 48-33 81t-81 33ZM232.5-687.5Q248-703 248-726t-15.5-38.5Q217-780 194-780t-38.5 15.5Q140-749 140-726t15.5 38.5Q171-672 194-672t38.5-15.5Z","copy":"M300-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h440q24 0 42 18t18 42v560q0 24-18 42t-42 18H300Zm0-60h440v-560H300v560ZM180-80q-24 0-42-18t-18-42v-620h60v620h500v60H180Zm120-180v-560 560Z","datasrc":"M480-120q-151 0-255.5-46.5T120-280v-400q0-66 105.5-113T480-840q149 0 254.5 47T840-680v400q0 67-104.5 113.5T480-120Zm0-488q86 0 176.5-26.5T773-694q-27-32-117.5-59T480-780q-88 0-177 26t-117 60q28 35 116 60.5T480-608Zm-1 214q42 0 84-4.5t80.5-13.5q38.5-9 73.5-22t63-29v-155q-29 16-64 29t-74 22q-39 9-80 14t-83 5q-42 0-84-5t-80.5-14q-38.5-9-73-22T180-618v155q27 16 61 29t72.5 22q38.5 9 80.5 13.5t85 4.5Zm1 214q48 0 99-8.5t93.5-22.5q42.5-14 72-31t35.5-35v-125q-28 16-63 28.5T643.5-352q-38.5 9-80 13.5T479-334q-43 0-85-4.5T313.5-352q-38.5-9-72.5-21.5T180-402v126q5 17 34 34.5t72 31q43 13.5 94 22t100 8.5Z","down":"M480-360 280-559h400L480-360Z","download":"M480-313 287-506l43-43 120 120v-371h60v371l120-120 43 43-193 193ZM220-160q-24 0-42-18t-18-42v-143h60v143h520v-143h60v143q0 24-18 42t-42 18H220Z","edit":"M180-180h44l472-471-44-44-472 471v44Zm-60 60v-128l575-574q8-8 19-12.5t23-4.5q11 0 22 4.5t20 12.5l44 44q9 9 13 20t4 22q0 11-4.5 22.5T823-694L248-120H120Zm659-617-41-41 41 41Zm-105 64-22-22 44 44-22-22Z","events":"M153-73q-33-33-33-81t33.25-81q33.25-33 80.75-33 14 0 24.5 2.5T280-258l85-106q-19-23-29-52.5t-5-61.5l-121-41q-15 25-39.5 39T114-466q-47.5 0-80.75-33.25T0-580q0-47.5 33.25-80.75T114-694q47.5 0 80.75 33.25T228-580v4l122 42q18-32 43.5-49t56.5-24v-129q-39-11-61.5-43T366-846q0-47.5 33-80.75T480-960q48 0 81 33.25T594-846q0 35-23 67t-61 43v129q31 7 57 24t44 49l121-42v-4q0-47.5 33.25-80.75T846-694q47.5 0 80.75 33T960-580q0 48-33.25 81T846-466q-32 0-57-14t-39-39l-121 41q5 32-4.5 61.5T595-364l85 106q11-5 21.5-7.5t24.06-2.5Q774-268 807-235t33 81q0 48-33 81t-81 33q-48 0-81-33.25T612-154q0-20 5.5-36t15.5-31l-85-106q-32.13 17-68.56 17Q443-310 411-327l-84 107q10 15 15.5 30.5T348-154q0 47.5-33 80.75T234-40q-48 0-81-33Zm-38.96-453q22.96 0 38.46-15.54 15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5Q91-634 75.5-618.46 60-602.93 60-579.96 60-557 75.54-541.5q15.53 15.5 38.5 15.5ZM272.5-115.54q15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5 22.96 0 38.46-15.54Zm246-692q15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5 22.96 0 38.46-15.54ZM480.5-370q37.5 0 63.5-26.5t26-64q0-37.5-26.1-63.5T480-550q-37 0-63.5 26.1T390-460q0 37 26.5 63.5t64 26.5Zm284 254.46q15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5 22.96 0 38.46-15.54Zm120-426q15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5 22.96 0 38.46-15.54ZM480-846ZM114-580Zm366 120Zm366-120ZM234-154Zm492 0Z","explore":"m303-303 270-83 83-270-270 83-83 270Zm176.76-137q-16.76 0-28.26-11.74-11.5-11.73-11.5-28.5 0-16.76 11.74-28.26 11.73-11.5 28.5-11.5 16.76 0 28.26 11.74 11.5 11.73 11.5 28.5 0 16.76-11.74 28.26-11.73 11.5-28.5 11.5Zm.51 360q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.22-60Q622-140 721-239.49q99-99.48 99-241Q820-622 721-721t-240.51-99q-141.52 0-241 99Q140-622 140-480.49q0 141.52 99.49 241 99.48 99.49 241 99.49ZM480-480Z","filter":"M400-240v-60h160v60H400ZM240-450v-60h480v60H240ZM120-660v-60h720v60H120Z","flask":"M172-120q-41.78 0-59.39-39T124-230l248-280v-270h-52q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h320q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-52v270l248 280q29 32 11.39 71T788-120H172Zm-12-60h640L528-488v-292h-96v292L160-180Zm318-300Z","folder":"M140-160q-24 0-42-18.5T80-220v-520q0-23 18-41.5t42-18.5h281l60 60h339q23 0 41.5 18.5T880-680v460q0 23-18.5 41.5T820-160H140Zm0-60h680v-460H456l-60-60H140v520Zm0 0v-520 520Z","full":"M120-120v-193h60v133h133v60H120Zm527 0v-60h133v-133h60v193H647ZM120-647v-193h193v60H180v133h-60Zm660 0v-133H647v-60h193v193h-60Z","goals":"M200-120v-680h343l19 86h238v370H544l-18.93-85H260v309h-60Zm300-452Zm95 168h145v-250H511l-19-86H260v251h316l19 85Z","grid":"M120-510v-330h330v330H120Zm0 390v-330h330v330H120Zm390-390v-330h330v330H510Zm0 390v-330h330v330H510ZM180-570h210v-210H180v210Zm390 0h210v-210H570v210Zm0 390h210v-210H570v210Zm-390 0h210v-210H180v210Zm390-390Zm0 180Zm-180 0Zm0-180Z","heat":"M220-400q0 63 28.5 118.5T328-189q-4-12-6-24.5t-2-24.5q0-32 12-60t35-51l113-111 113 111q23 23 35 51t12 60q0 12-2 24.5t-6 24.5q51-37 79.5-92.5T740-400q0-54-23-105.5T651-600q-21 15-44 23.5t-46 8.5q-61 0-101-41.5T420-714v-20q-46 33-83 73t-63 83.5q-26 43.5-40 89T220-400Zm260 24-71 70q-14 14-21.5 31t-7.5 37q0 41 29 69.5t71 28.5q42 0 71-28.5t29-69.5q0-20-7.5-37T551-306l-71-70Zm0-464v132q0 34 23.5 57t57.5 23q18 0 33.5-7.5T622-658l18-22q74 42 117 117t43 163q0 134-93 227T480-80q-134 0-227-93t-93-227q0-128 86-246.5T480-840Z","help":"M511-258q11-11 11-27t-11-27q-11-11-27-11t-27 11q-11 11-11 27t11 27q11 11 27 11t27-11Zm-62-135h59q0-26 6.5-47.5T555-490q31-26 44-51t13-55q0-53-34.5-85T486-713q-49 0-86.5 24.5T345-621l53 20q11-28 33-43.5t52-15.5q34 0 55 18.5t21 47.5q0 22-13 41.5T508-512q-30 26-44.5 51.5T449-393Zm31 313q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z","home":"M220-180h150v-250h220v250h150v-390L480-765 220-570v390Zm-60 60v-480l320-240 320 240v480H530v-250H430v250H160Zm320-353Z","info":"M453-280h60v-240h-60v240Zm50.5-323.2q9.5-9.2 9.5-22.8 0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2t23.52-9.2ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z","italic":"M224-199v-80h134l139-409H338v-80h380v80H584L445-279h159v80H224Z","left":"M561-240 320-481l241-241 43 43-198 198 198 198-43 43Z","link":"M450-280H280q-83 0-141.5-58.5T80-480q0-83 58.5-141.5T280-680h170v60H280q-58.33 0-99.17 40.76-40.83 40.77-40.83 99Q140-422 180.83-381q40.84 41 99.17 41h170v60ZM325-450v-60h310v60H325Zm185 170v-60h170q58.33 0 99.17-40.76 40.83-40.77 40.83-99Q820-538 779.17-579q-40.84-41-99.17-41H510v-60h170q83 0 141.5 58.5T880-480q0 83-58.5 141.5T680-280H510Z","lock":"M220-80q-24.75 0-42.37-17.63Q160-115.25 160-140v-434q0-24.75 17.63-42.38Q195.25-634 220-634h70v-96q0-78.85 55.61-134.42Q401.21-920 480.11-920q78.89 0 134.39 55.58Q670-808.85 670-730v96h70q24.75 0 42.38 17.62Q800-598.75 800-574v434q0 24.75-17.62 42.37Q764.75-80 740-80H220Zm0-60h520v-434H220v434Zm314.5-162.03Q557-324.06 557-355q0-30-22.67-54.5t-54.5-24.5q-31.83 0-54.33 24.5t-22.5 55q0 30.5 22.67 52.5t54.5 22q31.83 0 54.33-22.03ZM350-634h260v-96q0-54.17-37.88-92.08-37.88-37.92-92-37.92T388-822.08q-38 37.91-38 92.08v96ZM220-140v-434 434Z","menu":"M120-240v-60h720v60H120Zm0-210v-60h720v60H120Zm0-210v-60h720v60H120Z","merge":"M130-130v-220h60v160h160v60H130Zm480 0v-60h160v-160h60v220H610ZM287-341l-43-42 67-67H90v-60h221l-67-67 43-42 139 139-139 139Zm386 0L534-480l139-139 43 42-67 67h221v60H649l67 67-43 42ZM130-610v-220h220v60H190v160h-60Zm640 0v-160H610v-60h220v220h-60Z","more":"M479.86-160Q460-160 446-174.14t-14-34Q432-228 446.14-242t34-14Q500-256 514-241.86t14 34Q528-188 513.86-174t-34 14Zm0-272Q460-432 446-446.14t-14-34Q432-500 446.14-514t34-14Q500-528 514-513.86t14 34Q528-460 513.86-446t-34 14Zm0-272Q460-704 446-718.14t-14-34Q432-772 446.14-786t34-14Q500-800 514-785.86t14 34Q528-732 513.86-718t-34 14Z","mouse":"M480-80q-118 0-199-81t-81-199v-260q0-118 81-199t199-81q118 0 199 81t81 199v260q0 118-81 199T480-80Zm30-540h190q0-81-53-144t-137-74v218Zm-250 0h190v-218q-84 11-137 74t-53 144Zm219.79 480q91.21 0 155.71-64.35Q700-268.7 700-360v-200H260v200q0 91.3 64.29 155.65Q388.58-140 479.79-140Zm.21-420Zm30-60Zm-60 0Zm30 60Z","notif":"M160-200v-60h80v-304q0-84 49.5-150.5T420-798v-22q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v22q81 17 130.5 83.5T720-564v304h80v60H160Zm320-302Zm0 422q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM300-260h360v-304q0-75-52.5-127.5T480-744q-75 0-127.5 52.5T300-564v304Z","overview":"M510-570v-270h330v270H510ZM120-450v-390h330v390H120Zm390 330v-390h330v390H510Zm-390 0v-270h330v270H120Zm60-390h210v-270H180v270Zm390 330h210v-270H570v270Zm0-450h210v-150H570v150ZM180-180h210v-150H180v150Zm210-330Zm180-120Zm0 180ZM390-330Z","paint":"M437-80q-24 0-42-17.63-18-17.62-18-42.37v-200H220q-24 0-42-18t-18-42v-303q0-55 39.66-96 39.65-41 95.34-41h505v440q0 24-18 42t-42 18H583v200q0 24.75-18 42.37Q547-80 523-80h-86ZM220-554h520v-226h-56v171h-60v-171h-71v85h-60v-85H295q-32 0-53.5 23T220-703v149Zm0 154h520v-94H220v94Zm0 0v-94 94Z","phone":"M795-120q-116 0-236.5-56T335-335Q232-438 176-558.5T120-795q0-19.29 12.86-32.14Q145.71-840 165-840h140q14 0 24 10t14 25l26.93 125.64Q372-665 369.5-653.5t-10.73 19.73L259-533q26 44 55 82t64 72q37 38 78 69.5t86 55.5l95-98q10-11 23.15-15 13.15-4 25.85-2l119 26q15 4 25 16.04 10 12.05 10 26.96v135q0 19.29-12.86 32.14Q814.29-120 795-120ZM229-588l81-82-23-110H180q2 42 13.5 88.5T229-588Zm369 363q41 19 89 31t93 14v-107l-103-21-79 83ZM229-588Zm369 363Z","print":"M658-648v-132H302v132h-60v-192h476v192h-60Zm-518 60h680-680Zm599 95q12 0 21-9t9-21q0-12-9-21t-21-9q-12 0-21 9t-9 21q0 12 9 21t21 9Zm-81 313v-192H302v192h356Zm60 60H242v-176H80v-246q0-45.05 30.5-75.53Q141-648 186-648h588q45.05 0 75.53 30.47Q880-587.05 880-542v246H718v176Zm102-236v-186.21Q820-562 806.78-575q-13.23-13-32.78-13H186q-19.55 0-32.77 13.22Q140-561.55 140-542v186h102v-76h476v76h102Z","rec":"m383-310 267-170-267-170v340Zm97 230q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Zm0-60q142 0 241-99.5T820-480q0-142-99-241t-241-99q-141 0-240.5 99T140-480q0 141 99.5 240.5T480-140Zm0-340Z","redo":"M392-200q-95 0-163.5-64T160-422q0-94 68.5-158T392-644h294L572-758l42-42 186 186-186 186-42-42 114-114H391q-70 0-120.5 46.5T220-422q0 69 50.5 115.5T391-260h310v60H392Z","refresh":"M480-160q-133 0-226.5-93.5T160-480q0-133 93.5-226.5T480-800q85 0 149 34.5T740-671v-129h60v254H546v-60h168q-38-60-97-97t-137-37q-109 0-184.5 75.5T220-480q0 109 75.5 184.5T480-220q83 0 152-47.5T728-393h62q-29 105-115 169t-195 64Z","reports":"M660-160v-280h140v280H660Zm-250 0v-640h140v640H410Zm-250 0v-440h140v440H160Z","right":"M530-481 332-679l43-43 241 241-241 241-43-43 198-198Z","search":"M796-121 533-384q-30 26-70 40.5T378-329q-108 0-183-75t-75-181q0-106 75-181t182-75q106 0 180.5 75T632-585q0 43-14 83t-42 75l264 262-44 44ZM377-389q81 0 138-57.5T572-585q0-81-57-138.5T377-781q-82 0-139.5 57.5T180-585q0 81 57.5 138.5T377-389Z","segment":"M140-160q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42v520q0 24-18 42t-42 18H140Zm374-60h123v-520H514v520Zm-190 0h123v-520H324v520Zm-184 0h124v-520H140v520Zm557 0h123v-520H697v520Z","share":"M686-80q-47.5 0-80.75-33.25T572-194q0-8 5-34L278-403q-16.28 17.34-37.64 27.17Q219-366 194-366q-47.5 0-80.75-33T80-480q0-48 33.25-81T194-594q24 0 45 9.3 21 9.29 37 25.7l301-173q-2-8-3.5-16.5T572-766q0-47.5 33.25-80.75T686-880q47.5 0 80.75 33.25T800-766q0 47.5-33.25 80.75T686-652q-23.27 0-43.64-9Q622-670 606-685L302-516q3 8 4.5 17.5t1.5 18q0 8.5-1 16t-3 15.5l303 173q16-15 36.09-23.5 20.1-8.5 43.07-8.5Q734-308 767-274.75T800-194q0 47.5-33.25 80.75T686-80Zm.04-60q22.96 0 38.46-15.54 15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5Zm-492-286q22.96 0 38.46-15.54 15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5ZM724.5-727.54q15.5-15.53 15.5-38.5 0-22.96-15.54-38.46-15.53-15.5-38.5-15.5-22.96 0-38.46 15.54-15.5 15.53-15.5 38.5 0 22.96 15.54 38.46 15.53 15.5 38.5 15.5 22.96 0 38.46-15.54ZM686-194ZM194-480Zm492-286Z","star":"m323-245 157-94 157 95-42-178 138-120-182-16-71-168-71 167-182 16 138 120-42 178Zm-90 125 65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-355Z","strike":"M504-160q-78 0-142-41.5T269-313l69-29q20 48 65 77t101 29q52 0 83-27t31-73q0-23-9.5-48.5T582-430h84q14 23 21 46t7 48q0 78-53 127t-137 49ZM80-490v-60h800v60H80Zm394-316q66 0 117 31t75 86l-69 31q-14-34-46.5-53T474-730q-49 0-79 24t-30 66q0 8 1 15t3 15h-74q-2-8-3-16t-1-16q0-73 51-118.5T474-806Z","table":"M780-121H180q-24 0-42-18t-18-42v-599q0-24 18-42t42-18h600q24 0 42 18t18 42v599q0 24-18 42t-42 18ZM180-639h600v-141H180v141Zm130 60H180v398h130v-398Zm340 0v398h130v-398H650Zm-60 0H370v398h220v-398Z","textc":"M80 0v-160h800V0H80Zm140-280 220-560h80l220 560h-75l-57-150H352l-57 150h-75Zm156-214h208L482-765h-4L376-494Z","tools":"M705-128 447-388q-23 8-46 13t-47 5q-97.08 0-165.04-67.67Q121-505.33 121-602q0-31 8.16-60.39T152-718l145 145 92-86-149-149q25.91-15.16 54.96-23.58Q324-840 354-840q99.17 0 168.58 69.42Q592-701.17 592-602q0 24-5 47t-13 46l259 258q11 10.96 11 26.48T833-198l-76 70q-10.7 11-25.85 11Q716-117 705-128Zm28-57 40-40-273-273q16-21 24-49.5t8-54.5q0-75-55.5-127T350-782l102 104q9 9 8.5 21.5T451-635L318-510q-9.27 8-21.64 8-12.36 0-20.36-8l-98-97q3 77 54.67 127T354-430q25 0 53-8t49-24l277 277ZM476-484Z","touch":"M445-80q-29 0-56-12t-45-35L127-403l21-23q14-15 34.5-18.5T221-438l99 53v-365q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v465l-144-77 156 198q10 12 23.76 18 13.76 6 29.24 6h205q38 0 64-26t26-64v-170q0-25.5-17.25-42.75T680-460H460v-60h219.65q50.14 0 85.25 35 35.1 35 35.1 85v170q0 63-43.5 106.5T650-80H445ZM203-665q-11.07-18.75-17.04-40.49-5.96-21.74-5.96-44.76 0-70.75 49.5-120.25T350-920q71 0 120.5 49.74t49.5 120.3q0 22.96-5.96 44.62Q508.07-683.68 497-665l-52-30q7-12 11-26t4-29.48Q460-796 427.88-828q-32.12-32-78-32T272-827.92q-32 32.09-32 77.92 0 15 4 29t11 26l-52 30Zm285 335Z","trend":"M653-240v-60h127L539-541 372-374 80-665l43-43 248 248 167-167 283 283v-123h59v227H653Z","undo":"M259-200v-60h310q70 0 120.5-46.5T740-422q0-69-50.5-115.5T569-584H274l114 114-42 42-186-186 186-186 42 42-114 114h294q95 0 163.5 64T800-422q0 94-68.5 158T568-200H259Z","video":"M140-160q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h520q24 0 42 18t18 42v215l160-160v410L720-435v215q0 24-18 42t-42 18H140Zm0-60h520v-520H140v520Zm0 0v-520 520Z"};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const icon = (n, cls = '') => ICONS[n] ? `<svg class="px-i ${cls}" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICONS[n]}"/></svg>` : '';
  const num = v => Number(v) || 0;
  const align = c => (c && c.align) || 'r';

  /* ---------- shared chart ---------- */
  const W = 1200, H = 200;
  const niceMax = v => { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); for (const s of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (s * p >= v) return s * p; return 10 * p; };
  const pts = (vals, max) => vals.map((v, i) => [(vals.length > 1 ? i / (vals.length - 1) * W : W / 2), H - 6 - (max ? num(v) / max * (H - 20) : 0)]);
  const d = p => p.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  /* o: { labels:[], series:[{values, color, axis:'l'|'r', area, dash}], fmtL, fmtR, kind:'line'|'bar', tickEvery } */
  const chart = o => {
    const L = o.series.filter(s => s.axis !== 'r'), R = o.series.filter(s => s.axis === 'r');
    const mL = niceMax(Math.max(1, ...L.flatMap(s => s.values.map(num))));
    const mR = R.length ? niceMax(Math.max(1, ...R.flatMap(s => s.values.map(num)))) : 0;
    const n = o.labels.length;
    const every = o.tickEvery || (n > 16 ? Math.ceil(n / 6) : n > 8 ? 2 : 1);
    const grid = [0, 1, 2, 3, 4].map(i => `<line x1="0" x2="${W}" y1="${6 + i * (H - 20) / 4}" y2="${6 + i * (H - 20) / 4}"/>`).join('');
    let marks = '';
    if (o.kind === 'bar') {
      const s = o.series[0], bw = W / n * 0.56;
      marks = s.values.map((v, i) => { const h = num(v) / mL * (H - 20); return `<rect x="${(i + 0.5) * W / n - bw / 2}" y="${H - 6 - h}" width="${bw}" height="${h}" rx="3" fill="${s.colors?.[i] || s.color}"/>`; }).join('');
    } else {
      marks = o.series.map(s => {
        const p = pts(s.values, s.axis === 'r' ? mR : mL);
        return (s.area ? `<path d="${d(p)} L${W} ${H - 6} L0 ${H - 6} Z" fill="${s.color}" fill-opacity=".12" stroke="none"/>` : '')
          + `<path d="${d(p)}" fill="none" stroke="${s.color}" stroke-width="2.25" vector-effect="non-scaling-stroke" stroke-linejoin="round"${s.dash ? ' stroke-dasharray="6 5"' : ''}/>`;
      }).join('');
    }
    const ax = (max, fmt, side, color) => `<div class="px-ax px-ax-${side}"${color ? ` style="color:${color}"` : ''}>${[1, .75, .5, .25, 0].map(f => `<span>${esc(fmt(max * f))}</span>`).join('')}</div>`;
    const ticks = o.labels.map((l, i) => {
      const show = (i % every === 0 && !(i > n - 1 - every && i !== n - 1 && n - 1 - i < every * 0.6)) || i === n - 1;
      const left = o.kind === 'bar' ? (i + 0.5) / n * 100 : (n > 1 ? i / (n - 1) * 100 : 50);
      return show ? `<span class="${n <= 6 || i % (every * 2) === 0 || i === n - 1 ? 'k' : ''}" style="left:${left}%">${esc(l)}</span>` : '';
    }).join('');
    return `<div class="px-chart${o.kind === 'bar' ? ' px-chart-bar' : ''}${R.length ? '' : ' px-one'}" aria-hidden="true">
      ${ax(mL, o.fmtL || String, 'l', L.length === 1 && R.length ? L[0].color : '')}
      <div class="px-plot"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><g class="px-grid">${grid}</g>${marks}</svg></div>
      ${R.length ? ax(mR, o.fmtR || String, 'r', R[0].color) : '<i></i>'}
      <div class="px-ticks${o.kind === 'bar' ? ' px-ticks-bar' : ''}">${ticks}</div>
    </div>`;
  };

  /* generic table: t = { caption, aria, columns:[{label, align}], rows:[{cells:[], cls, head}], foot:[], cls } */
  const table = (t, wrapCls) => `<section class="px-tw ${wrapCls || ''}" tabindex="0" aria-label="${esc(t.aria || t.caption)}">
    <table class="px-t ${t.cls || ''}">
      <caption class="visually-hidden">${esc(t.caption)}</caption>
      <thead><tr>${t.columns.map(c => `<th scope="col" class="a-${align(c)}">${c.html || esc(c.label)}</th>`).join('')}</tr></thead>
      <tbody>${t.rows.map(r => `<tr${r.cls ? ` class="${r.cls}"` : ''}>${r.cells.map((c, i) => i === 0 ? `<th scope="row" class="a-${align(t.columns[0])}">${c}</th>` : `<td class="a-${align(t.columns[i])}">${c}</td>`).join('')}</tr>`).join('')}</tbody>
      ${t.foot ? `<tfoot><tr>${t.foot.map((c, i) => i === 0 ? `<th scope="row" class="a-l">${c}</th>` : `<td class="a-${align(t.columns[i])}">${c}</td>`).join('')}</tr></tfoot>` : ''}
    </table></section>`;

  const avatar = l => `<span class="px-av" aria-hidden="true">${esc(l || 'N')}</span>`;

  /* ---------- Google Ads ---------- */
  const GA_NAV = {
    campaigns: ['Overview', 'Recommendations', 'Insights and reports', 'Campaigns', 'Ad groups', 'Ads', 'Assets', 'Audiences, keywords and content', 'Change history'],
    goals: ['Summary', 'Conversions', 'Summary ', 'Settings', 'Uploads', 'Store sales', 'Measurement', 'Attribution']
  };
  const googleAds = o => {
    const section = o.section || 'campaigns';
    const rail = [['addc', 'Create', 'create'], ['campaign', 'Campaigns', 'campaigns'], ['goals', 'Goals', 'goals'], ['tools', 'Tools', 'tools'], ['billing', 'Billing', 'billing'], ['admin', 'Admin', 'admin']];
    const sub = (o.subnav || GA_NAV[section]).map(s => {
      const label = s.trim(), on = s === o.subActive, group = ['Insights and reports', 'Campaigns', 'Audiences, keywords and content', 'Conversions', 'Measurement'].includes(s);
      const child = ['Ad groups', 'Ads', 'Assets', 'Summary ', 'Settings', 'Uploads', 'Store sales', 'Attribution'].includes(s);
      return `<span class="${on ? 'on ' : ''}${child ? 'ch' : ''}">${esc(label)}${group ? icon('down', 'px-dd') : ''}</span>`;
    }).join('');
    const metrics = o.metrics ? `<div class="px-gtiles">${o.metrics.map(m => `<div class="px-gtile${m.color ? ' on c-' + m.color : ''}"><span>${esc(m.label)}${icon('down')}</span><b>${esc(m.value)}</b></div>`).join('')}</div>` : '';
    return `<section class="px px-search-report${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria)}">
      <header class="px-gh">
        ${icon('menu', 'px-gh-menu')}<span class="px-gh-brand">Google Ads</span>
        <span class="px-gh-acct"><b>${esc(o.account)}</b><small>${esc(o.accountSub || '')}</small></span>
        <span class="px-gh-search">${icon('search')}<span>Search for a page or campaign</span></span>
        <span class="px-gh-icons">${icon('refresh')}${icon('help')}${icon('notif')}${avatar(o.avatar)}</span>
      </header>
      <div class="px-gbody">
        <div class="px-grail" aria-hidden="true">${rail.map(([i, l, k]) => `<span class="${k === section ? 'on' : ''}${k === 'create' ? ' cr' : ''}"><i>${icon(i)}</i>${l}</span>`).join('')}</div>
        <div class="px-gsub" aria-hidden="true">${sub}</div>
        <div class="px-gmain">
          <div class="px-gtitle"><strong>${esc(o.title)}</strong><span class="px-gdate">${icon('left')}<span><small>${esc(o.dateKind || 'Custom')}</small><b>${esc(o.dateLabel)}</b></span>${icon('down')}${icon('right')}</span></div>
          ${o.filters ? `<div class="px-gfilter">${icon('filter')}${o.filters.map(f => `<span class="px-chip">${esc(f)}</span>`).join('')}<span class="px-gadd">Add filter</span></div>` : ''}
          ${metrics || o.chart ? `<div class="px-gcard">${metrics}${o.chart ? chart(o.chart) : ''}</div>` : ''}
          ${o.table ? `<div class="px-gcard px-gtablecard">
            <div class="px-gtbar"><b>${esc(o.table.title || 'Campaigns')}</b><span>${icon('filter')}${icon('segment')}${icon('columns')}${icon('chart')}${icon('download')}${icon('full')}${icon('more')}</span></div>
            ${table(o.table)}</div>` : ''}
          ${o.after || ''}
        </div>
      </div>
    </section>`;
  };

  /* ---------- Google Analytics 4 ---------- */
  const ga4 = o => `<section class="px px-g4${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria)}">
    <header class="px-g4h">
      <span class="px-g4-brand">Analytics</span>
      <span class="px-g4-acct"><small>All accounts › ${esc(o.accountName)}</small><b>${esc(o.property)}${icon('down')}</b></span>
      <span class="px-g4-search">${icon('search')}<span>Try searching “acquisition overview”</span></span>
      <span class="px-gh-icons">${icon('apps')}${icon('help')}${icon('more')}${avatar(o.avatar)}</span>
    </header>
    <div class="px-gbody px-g4body">
      <div class="px-g4rail" aria-hidden="true">${[['home', 'Home'], ['reports', 'Reports', 1], ['explore', 'Explore'], ['ads', 'Advertising']].map(([i, l, on]) => `<span class="${on ? 'on' : ''}"><i>${icon(i)}</i>${l}</span>`).join('')}<span class="px-g4adm"><i>${icon('admin')}</i>Admin</span></div>
      <div class="px-gsub px-g4sub" aria-hidden="true"><span class="on">Reports snapshot</span><span>Realtime overview</span><span class="grp">Life cycle${icon('down', 'px-dd')}</span><span class="ch">Acquisition</span><span class="ch">Engagement</span><span class="ch">Monetisation</span><span class="ch">Retention</span><span class="grp">User${icon('down', 'px-dd')}</span><span class="ch">User attributes</span><span class="ch">Tech</span></div>
      <div class="px-gmain px-g4main">
        <div class="px-gtitle"><span class="px-g4chips"><span class="px-chip px-g4all"><i></i>All users</span><span class="px-chip px-g4cmp">${icon('add')}Add comparison</span></span><span class="px-gdate px-g4date"><span><small>Custom</small><b>${esc(o.dateLabel)}</b></span>${icon('down')}</span></div>
        <div class="px-g4titlerow"><strong>Reports snapshot</strong><span>${icon('share')}${icon('edit')}</span></div>
        <div class="px-g4grid">
          <div class="px-g4card">
            <div class="px-g4tabs">${o.metrics.map((m, i) => `<div class="${i === 0 ? 'on' : ''}"><span>${esc(m.label)}</span><b>${esc(m.value)}</b>${m.delta ? `<small>${esc(m.delta)}</small>` : ''}</div>`).join('')}</div>
            ${chart(o.chart)}
            <p class="px-legend">${o.chart.series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</p>
          </div>
          <div class="px-g4card px-g4side">
            <p class="px-g4ct">${esc(o.side.title)} <b>${esc(o.side.dim)}</b>${icon('down')}</p>
            ${table(o.side.table, 'px-g4tw')}
            <p class="px-g4link">View traffic acquisition ${icon('right')}</p>
          </div>
        </div>
        ${o.table ? `<div class="px-g4card px-g4tablecard">${table(o.table)}</div>` : ''}
      </div>
    </div>
  </section>`;

  /* ---------- Meta Ads Manager ---------- */
  const meta = o => {
    const rail = [['menu'], ['overview'], ['campaign', 1], ['audience'], ['billing'], ['events'], ['admin'], ['help']];
    return `<section class="px px-meta${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria)}">
      <div class="px-mrail" aria-hidden="true">${rail.map(([i, on]) => `<span class="${on ? 'on' : ''}">${icon(i)}</span>`).join('')}</div>
      <div class="px-mmain">
        <div class="px-mhead">
          <span class="px-macct">${avatar((o.account || 'A')[0])}<span><b>${esc(o.account)}</b><small>${esc(o.accountSub || 'Ad account')}</small></span>${icon('down')}</span>
          <span class="px-mupd">${icon('refresh')}Report snapshot</span>
          <span class="px-mbtn">Discard drafts</span><span class="px-mbtn pri">Review and publish</span>
        </div>
        <div class="px-mbar"><span class="px-msearch">${icon('search')}<span>Search and filter</span></span><span class="px-mdate">${icon('calendar')}<span>${esc(o.dateLabel)}</span>${icon('down')}</span></div>
        <div class="px-mtabs" aria-hidden="true">${[['folder', o.tabs?.[0] || 'Campaigns', 1], ['grid', 'Ad sets'], ['ad', 'Ads']].map(([i, l, on]) => `<span class="${on ? 'on' : ''}">${icon(i)}${esc(l)}</span>`).join('')}</div>
        <div class="px-mtool" aria-hidden="true">
          <span class="px-mcreate">${icon('add')}Create</span><span class="px-mtb">${icon('copy')}Duplicate${icon('down')}</span><span class="px-mtb">${icon('edit')}Edit${icon('down')}</span><span class="px-mtb">${icon('flask')}Experiments</span><span class="px-mtb">More${icon('down')}</span>
          <span class="px-mtr"><span class="px-mtb">${icon('columns')}Columns: ${esc(o.columnsPreset || 'Performance')}${icon('down')}</span><span class="px-mtb">${icon('segment')}Breakdown: ${esc(o.breakdown || 'Month')}${icon('down')}</span><span class="px-mtb">${icon('reports')}Reports${icon('down')}</span></span>
        </div>
        <div class="px-msplit${o.side ? '' : ' px-nosides'}">
          ${table(o.table, 'px-mtw')}
          ${o.side ? `<aside class="px-mside" aria-hidden="true"><p class="px-msh">${icon('chart')}${esc(o.side.title)}</p>${o.side.sub ? `<p class="px-mss">${o.side.sub}</p>` : ''}${chart(o.side.chart)}${o.side.note ? `<p class="px-mnote">${o.side.note}</p>` : ''}</aside>` : ''}
        </div>
        ${o.after || ''}
      </div>
    </section>`;
  };

  /* ---------- Meta Events Manager ---------- */
  const events = o => `<section class="px px-meta px-em${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria)}">
    <div class="px-mrail" aria-hidden="true">${[['menu'], ['add'], ['datasrc', 1], ['conv'], ['link'], ['admin']].map(([i, on]) => `<span class="${on ? 'on' : ''}">${icon(i)}</span>`).join('')}</div>
    <div class="px-emsrc" aria-hidden="true"><p class="px-emh">Data sources</p><span class="px-msearch">${icon('search')}<span>Search by name or ID</span></span><div class="px-emitem on">${icon('datasrc')}<span><b>${esc(o.dataset)}</b><small>Dataset</small></span></div></div>
    <div class="px-mmain">
      <div class="px-emtop"><span><b>${esc(o.dataset)}</b><small>${esc(o.datasetSub)}</small></span><span class="px-mdate">${icon('calendar')}<span>${esc(o.dateLabel)}</span>${icon('down')}</span></div>
      <div class="px-emtabs" aria-hidden="true"><span class="on">Overview</span><span>Diagnostics</span><span>History</span><span>Settings</span></div>
      <div class="px-emkpis">${o.kpis.map(k => `<div><span>${esc(k.label)}</span><b>${esc(k.value)}</b>${k.sub ? `<small>${esc(k.sub)}</small>` : ''}</div>`).join('')}</div>
      <div class="px-emchart"><p class="px-msh">${esc(o.chartTitle)}</p>${chart(o.chart)}</div>
      ${table(o.table, 'px-mtw')}
      ${o.after || ''}
    </div>
  </section>`;

  /* ---------- TikTok Ads Manager ---------- */
  const tiktok = o => `<section class="px px-tt${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria)}">
    <header class="px-th">
      <span class="px-tbrand">TikTok <span>Ads Manager</span></span>
      <span class="px-tnav" aria-hidden="true"><span>Dashboard</span><span class="on">Campaign</span><span>Tools${icon('down')}</span><span>Analytics${icon('down')}</span><span>Assets</span></span>
      <span class="px-tacct"><span><b>${esc(o.account)}</b><small>${esc(o.accountSub || 'Ad account')}</small></span>${icon('down')}</span>
      <span class="px-gh-icons">${icon('notif')}${icon('help')}${avatar(o.avatar)}</span>
    </header>
    <div class="px-tsub">
      <div class="px-ttabs" aria-hidden="true"><span class="on">${icon('folder')}Campaign<small>${esc(o.campaignCount || 1)}</small></span><span>${icon('grid')}Ad group</span><span>${icon('ad')}Ad</span></div>
      <span class="px-tdate">${icon('calendar')}<span>${esc(o.dateLabel)}</span>${icon('down')}</span>
    </div>
    <div class="px-tbody">
      <div class="px-tcard">
        <div class="px-tch"><b>Data overview</b><span>${icon('columns')}Customise metrics</span></div>
        <div class="px-ttiles">${o.metrics.map((m, i) => `<div class="${i === 0 ? 'on a' : i === 1 ? 'on b' : ''}"><span>${esc(m.label)}${icon('info')}</span><b>${esc(m.value)}</b></div>`).join('')}</div>
        ${chart(o.chart)}
        <p class="px-legend">${o.chart.series.map(s => `<span><i style="background:${s.color}"></i>${esc(s.name)}</span>`).join('')}</p>
      </div>
      <div class="px-tcard px-ttablecard">
        <div class="px-tbar" aria-hidden="true"><span class="px-tcreate">${icon('add')}Create</span><span class="px-tbtn">Edit${icon('down')}</span><span class="px-tbtn">${icon('filter')}Filter</span><span class="px-tsearch">${icon('search')}<span>Search by name or ID</span></span><span class="px-tbr">${icon('columns')}Custom columns${icon('down')}${icon('download')}</span></div>
        ${table(o.table, 'px-ttw')}
      </div>
    </div>
  </section>`;

  /* ---------- Microsoft Clarity ---------- */
  const clarity = o => `<section class="px px-cl${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria)}">
    <header class="px-clh">
      <span class="px-clbrand">Clarity</span>
      <span class="px-clproj"><b>${esc(o.project)}</b>${icon('down')}</span>
      <span class="px-clnav" aria-hidden="true"><span class="on">Dashboard</span><span>Recordings</span><span>Heatmaps</span><span>Copilot</span><span>Settings</span></span>
      <span class="px-gh-icons">${icon('help')}${icon('notif')}${avatar(o.avatar)}</span>
    </header>
    <div class="px-clbar" aria-hidden="true"><span class="px-clchip">${icon('calendar')}${esc(o.dateLabel)}${icon('down')}</span><span class="px-clchip">${icon('filter')}Filters</span><span class="px-clchip">Segments${icon('down')}</span><span class="px-cllink">Save as segment</span></div>
    <div class="px-clmain">
      <div class="px-clcards">${o.cards.map(c => `<div class="px-clc"><span>${esc(c.label)}${icon('info')}</span><b>${esc(c.value)}</b>${c.sub ? `<small>${esc(c.sub)}</small>` : ''}</div>`).join('')}</div>
      <p class="px-clh2">Insights</p>
      <div class="px-clins">${o.insights.map(c => `<div class="px-clc px-cli"><span>${icon(c.icon || 'mouse')}${esc(c.label)}</span><b>${esc(c.value)}<small> of sessions</small></b><em>${esc(c.note)}</em>${c.spark || ''}</div>`).join('')}</div>
      <div class="px-clrow">
        <div class="px-clc px-cldev"><span>Device</span>${o.devices.map(([k, v]) => `<p><span>${esc(k)}</span><b>${esc(v)}%</b><i style="--w:${num(v)}%"></i></p>`).join('')}</div>
        <div class="px-clc px-cltable">${table(o.table)}</div>
      </div>
    </div>
  </section>`;

  /* ---------- Google Sheets ---------- */
  const sheets = o => {
    const cols = o.columns;
    let r = 0;
    const rows = o.rows.map(row => `<tr><th scope="row" class="px-srn">${++r}</th>${row.map(c => typeof c === 'string' ? `<td>${c}</td>` : `<td class="${c.cls || ''}"${c.span ? ` colspan="${c.span}"` : ''}>${c.html ?? esc(c.v)}</td>`).join('')}</tr>`).join('');
    return `<section class="px px-sh${o.cls ? ' ' + o.cls : ''}" aria-label="${esc(o.aria)}">
      <header class="px-shh">
        ${icon('table', 'px-shdoc')}
        <span class="px-shtitle"><span><b>${esc(o.title)}</b>${icon('star')}${icon('folder')}${icon('cloud')}</span><span class="px-shmenu" aria-hidden="true"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Data</span><span>Tools</span><span>Extensions</span><span>Help</span></span></span>
        <span class="px-shright" aria-hidden="true">${icon('chart')}<span class="px-shshare">${icon('lock')}Share</span>${avatar(o.avatar)}</span>
      </header>
      <div class="px-shtool" aria-hidden="true">${icon('search')}${icon('undo')}${icon('redo')}${icon('print')}${icon('paint')}<span class="px-shsel">100%${icon('down')}</span><i></i><span>£</span><span>%</span><span>.0</span><span>.00</span><span>123</span><i></i><span class="px-shsel">Default (Arial)${icon('down')}</span><span class="px-shsel">10</span><i></i>${icon('bold')}${icon('italic')}${icon('strike')}${icon('textc')}<i></i>${icon('borders')}${icon('merge')}</div>
      <div class="px-shfx" aria-hidden="true"><span class="px-shref">${esc(o.ref || 'A1')}</span><span class="px-shfxi">fx</span><span>${esc(o.formula || '')}</span></div>
      <section class="px-shwrap" tabindex="0" aria-label="${esc(o.caption)}">
        <table class="px-shgrid"><caption class="visually-hidden">${esc(o.caption)}</caption>
          <thead><tr><td class="px-shc"></td>${cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
          <tbody>${rows}</tbody></table>
      </section>
      <div class="px-shtabs" aria-hidden="true"><span class="px-shplus">${icon('add')}</span><span class="px-shall">${icon('menu')}</span>${o.tabs.map(t => `<span class="${t === o.activeTab ? 'on' : ''}">${esc(t)}${t === o.activeTab ? icon('down') : ''}</span>`).join('')}</div>
    </section>`;
  };

  const sparkline = (vals, color) => { const v = vals.map(num), mx = Math.max(...v) * 1.15 || 1, mn = Math.min(...v) * 0.85; return `<svg class="px-spark" viewBox="0 0 ${W} 60" preserveAspectRatio="none" aria-hidden="true"><path d="${v.map((x, i) => (i ? 'L' : 'M') + (i / (v.length - 1) * W).toFixed(1) + ' ' + (56 - (x - mn) / (mx - mn || 1) * 50).toFixed(1)).join(' ')}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`; };
  const toggle = (on = true) => `<span class="px-tog${on ? ' on' : ''}" aria-hidden="true"></span>`;
  const dot = (c, label) => `<span class="px-dot" style="--c:${c}"></span>${esc(label)}`;

  const api = { esc, icon, chart, table, googleAds, ga4, meta, events, tiktok, clarity, sheets, sparkline, toggle, dot };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PlatformUI = api;
})(typeof window !== 'undefined' ? window : globalThis);

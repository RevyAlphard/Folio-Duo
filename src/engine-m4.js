function engine_m4(screen,pack,kit){
const V=screen,ctx=V.getContext('2d',{alpha:false}),pool=new Map();
let signalOn=true;
const common=pack.common;
function bitmap(name,src){
 if(common[name]&&pool.has(name))return pool.get(name);
 const r=(async()=>{const i=new Image();i.src=src;await i.decode();return typeof createImageBitmap==='function'?createImageBitmap(i):i})();
 if(common[name])pool.set(name,r);return r;
}
const headsetSrc=pack.insert;
const crest=["M627 60 L1125.8306 348 1125.8306 428 L820 428 C749.04 428 691.75 453.6602 644.6402 487.8531 570.8083 541.4413 517.9398 613.9231 458.8905 657.9225 421.389 685.866 383.2804 703 334 703 L128.1694 703 128.1694 348 Z","M128.1694 779 L334 779 C402.8796 779 458.4702 753.014 504.3003 718.8647 576.2006 665.2897 628.68 593.3459 689.2826 549.3597 727.722 521.4598 767.76 504 820 504 L1125.8306 504 1125.8306 748 L874 748 C812.1859 748 762.395 766.9377 721.4472 792.6525 657.2151 832.9896 613.0857 886.1945 562.0949 917.8951 529.7316 938.0152 495.2377 951 448 951 L174.9347 951 128.1694 924 Z","M306.5706 1027 L448 1027 C510.5223 1027 560.8572 1008.1544 602.2212 982.4387 667.0877 942.1117 711.4019 888.7043 761.8654 857.0137 793.9058 836.8927 827.7341 824 874 824 L1125.8306 824 1125.8306 924 627 1212 Z"].map(s=>new Path2D(s)),waveMark=["M40 498 L454 498 C637 498 720 109 915 109 1086 109 1020 498 1124 498 L1265 498 1238.6 542 L1118 542 C1016 542 1070 171 915 171 764 171 653 542 473 542 L66.4 542 Z","M1295 498 L1335 498 C1394 498 1439 352 1515 352 1603 352 1576 498 1658 498 L1942 498 1915.6 542 L1658 542 C1574 542 1598 399 1515 399 1447 399 1400 542 1335 542 L1268.6 542 Z","M1822 498 L1942 498 1915.6 542 1795.6 542 Z","M40 567 L482 567 C657 567 762 219 915 219 1064 219 1004 567 1112 567 L1223.6 567 1197.2 611 L1108 611 C991 611 1060 281 915 281 786 281 661 611 491 611 L66.4 611 Z","M1253.6 567 L1333 567 C1405 567 1438 431 1515 431 1598 431 1570 567 1656 567 L1942 567 1915.6 611 L1656 611 C1568 611 1594 478 1515 478 1449 478 1409 611 1333 611 L1227.2 611 Z","M1822 567 L1942 567 1915.6 611 1795.6 611 Z","M40 636 L493 636 C675 636 781 329 915 329 1049 329 986 636 1099 636 L1182.2 636 1155.8 680 L1097 680 C964 680 1040 391 915 391 799 391 692 680 503 680 L66.4 680 Z","M1212.2 636 L1333 636 C1407 636 1442 510 1515 510 1593 510 1566 636 1654 636 L1942 636 1915.6 680 L1654 680 C1562 680 1588 557 1515 557 1456 557 1411 680 1333 680 L1185.8 680 Z","M1822 636 L1942 636 1915.6 680 1795.6 680 Z"].map(s=>new Path2D(s)),digits=["M0 10 L10 0H142L156 14V84L139 101L156 116V187L140 203H0V162H99L104 157V126L99 122H33V81H98L104 76V45L99 40H0Z","M166 0H343V35L267 203H208L286 41H166Z","M166 51H240L225 68H166Z","M166 73H221L211 84H166Z","M0 123H23V162H0Z"].map(s=>new Path2D(s));

const first=(()=>{
const index=0, textures={...common,...pack["cam"+index]};
const cfg={"speed":[388.58,390.84,393.77,390.21,392.38,392.93,389.88,387.37,385.75,385.5,387.37,389.04,386.87,387.81,388.28,389,387.64,386.9,384.78,383.29,384.4,383.59,382.58,382.35,386.67,385.07,382.1,382.92,379.95,382.17,382.75,379.73,381.95,381.88,383.24,380.62,381.82,380.79,381.07,379.41,377.29,379.51,377.73,377.81,380.42,380.22,381.1,379.02,376.95,378.06,376.04,375.89,375.72,376.84,378.58,377.58,378.91,378.3,375.28,377.37,373.65,376.09,372.92,373.09,376.98,375.67,374.34,378.2,373.11,374.41,373.81,372.17,371.49,371.51,369.9,371.88,371.29,369.2,370.03,367.07,368.29,367.17,364.85,364.15,364.99,364.53,365.02,366.2,364.38,361.51,362.92,359.49,361.4,360.05,361.42,360.4,362.11,361.22,363.61,361.25,358.74,358.98,359.82,358.59,358.83,356.07,357.98,360.41,360.31,358.1,359.05,357.33,356.32,357.96,354.28,355.54,357.42,358.15,357.22,355.98,355.79,356.91,355.69,354.37,353.09,355.31,356.01,354.65,355.26,358.8,355.3,355.51,355.91,353.53,352.14,353.99,353.31,355.77,356.51,358.64,358.18,357.36,354.49,357.88,355.17,353.79,354.34,351.39,354.99,354.69,352.66,353.39,352.79,349.61,348.59,348.48,349.44,351.78,350.82,349.35,351.02,350.44,350.07,347.49,347.38,346.77,347.12,344.78,347.3,350.93,347.5,348.23,348.52,349.74,350.72,348.5,348.83,349.69,348.11,348.15,348.85,348.77,352.78,353.12,348.52,350.88,350.89,348.56,354.68,358.18,360.91,364.41,365.5,370.26,373.37,373.34,375.02,380.56,380.65,383.1,390.51,392.23,397.87,400.56,403.37,404.29,407.62,408.54,411.04,414.77,420.72,422.84,426.36,431.24,436.47,436.77,442.18,445.88,447.71,452.89,459.96,461.38,467.32,472.41,474.7,479.68,478.67,483.91,487.98,487.37,491.36,495.82,501.7,500.48,502.84,503.1,500.67,503.78,498.52,498.12,492.52,490.32,488.96,485.97,480.65,482.92,480.09,476.68,476.7,470.37,469.02,474.78,473.23,476.94,480.34,480.33,481.98,481.65,482.33,484.99,482.28,485.2,484.39,486.99,489.19,491.36,491.18,490.21,491.67,488.09,492.6,491.93,492.27,495.68,494.85,497.59,497.96,497.65,499.49,502.81,501.04,501.25,502.44,505.75,506.49,506.35,510.09,508.03,508.74,510.93,512.16,510.09,510.14,514.56,514.61,515.35,517.92,517.11,515.4,518.19,517.3,517.02,516.42,515.93,519.46,520.4,519.2,520.44,519.79,520,518.37,518.41,518.49,518.64,518.99,518.43,521.34,521.47,519.32,520.61,519.02,519.29,518.78,519.31,521.72,522.63,519.88,522.21,521.55,523.24,522.13,522.9,519.77,521.5,520.29,520.1,522.07,520.88,522.76,521.01,523.27,519.66,520.62,519.54,521.18,519.57,518.9,520.93,522.51,520.7,522.38,517.05,515.78,517.94,516.21,513.23,514.26,516.17,513.36,517.12,512.08,514.5,513.83,511.15,508.13,510.06,506.83,507.5,508.66,509.91,508.8,507.57,506.74,506.08,505,503.67,501.16,500.38,503.48,501.33,502.12,503.73,500.1,500.77,497.55,496.34,497.04,495.87,496.27,497.88,496.57,493.75,496.09,491.1,489.67,489.33,489.08,487.59,486.73,486.73,487.12,485.2,485.44,483.5,483.31,480.67,478.41,479.64,476.56,479.39,478.87,477.22,479.43,477.82,472.54,473.68,470.47,469.02,471.47,468.91,470.77,470.13,467.59,469.31,467.54,463.05,461.99,459.5,459.88,458.78,458.22,458.29,460.08,457.88,458.06,455.62,450.59,452.36,449.1,447.27,446.17,446.01,445.11,447.33,445.41,441.55,442.51,439.62,435.39,436.61,434.95,434.35,436.15,434.69,435.3,433.12,430.38,428.13,427.04,423.58,422.79,422.95,423.81,421.26,419.87,419.19,418.47,414.37,415.11,414.94,412.1,410.6,411.8],"brake":[731.59,732.69,732.96,732.24,732.9,732.43,731.11,731.53,732.22,729.9,731.73,732.63,732.88,732.71,733.73,733.73,732.03,732.71,732.65,731.09,731.53,732.6,732.94,731.23,733.32,732.13,732.39,731.93,731.64,731.67,730.32,730.82,730.97,731.62,731.58,733.32,732.5,733.08,730.95,731.74,731.98,730.37,732.23,732.98,733.02,732.84,731.39,733.61,733.03,732.04,731.72,731.98,730.54,731.55,731.92,732.2,732.88,731.33,732.67,732.16,731.08,732.19,731.65,730.2,733.41,732.8,732.17,732.58,731.54,733.24,731.05,730.74,731.15,732.19,732.5,732.63,731.67,732.95,732.49,732.93,732.08,731.88,731.58,730.3,730.71,730.78,732.41,733.99,733.6,733.3,733.34,731.8,732.26,731.37,730.52,732.77,732.23,732.99,733.75,732.41,732.9,731.21,731.61,730.8,731.14,732.38,731.82,733.64,731.3,732.83,733.28,731.95,731.54,732.06,729.92,732.21,732.35,731.46,732.15,731.34,732.83,731.91,730.48,731.65,730.23,730.25,730.81,732.67,731.9,731.13,731.32,732.2,731.55,729.52,731.08,729.63,728.83,730.42,731.82,730.31,731.48,729.87,728.97,729.65,727.97,726.47,724.44,725.01,725.23,724.27,722.94,721.92,720.37,718.81,717.47,717.41,715.22,717.4,710.65,706.37,703.22,697.66,693.17,687.25,681.85,675.08,671.73,665.42,662.11,658.26,653.11,646.56,642.85,636.81,630.62,626.37,620.86,617.19,609.86,606.02,602.98,599.7,594.99,594.85,590.54,588.63,585.43,582.77,579.22,578.2,576.02,575.75,576.45,574.76,575.17,572.97,571.8,570.56,569.82,571.02,573.86,574.64,579.1,579,581.59,581.77,583.74,587.69,591.66,596.57,603.07,610.16,614.28,621.85,626.86,631.8,633.38,635.15,638.18,640.62,639.48,640.07,640.82,642.15,642.35,642.88,641.17,639.3,639.94,639.74,640.43,637.74,636.57,635.68,634.85,632.93,632.36,632.26,630.87,631.6,632.47,635.44,634.07,634.14,635.38,636.4,635.58,637.22,639.2,639.02,640.51,641.67,642.53,642.95,645.43,645.64,648.16,648.95,648.43,649.35,651.42,651.41,654.73,657.29,657.42,661.93,663.69,665.44,665.5,666.26,669.29,669.95,673.75,674.94,678.52,678.52,681.84,682.92,686.15,687.59,688.82,689.63,690.81,692.07,695.04,697.86,698.63,700.33,700.93,700.54,702.71,702.14,702.07,706.06,704.8,707.47,708.45,709.01,710.16,710.14,710.29,712.16,711.35,713,715.06,714.35,717.18,717.4,718.21,717.9,717.34,717.16,717.75,718.84,718.44,721.54,721.11,721.53,722.26,723.87,722.28,723.11,723.29,724.9,726.23,726.45,728.81,729.42,730.44,730.47,730.66,730.2,729.73,730.28,729.51,729.45,730.86,729.53,732.08,732.21,731.32,730.87,730.51,728.81,730.38,729.18,731.41,732.49,732.92,732.76,733.73,732.92,732.05,732.16,731.32,730.85,730.93,732.13,732.23,733.03,734.12,734.51,733.06,732.36,733.42,731.21,730.89,732.02,731.42,734.56,734.16,734.28,733.36,733.4,730.88,732.09,731.65,733.17,732.95,732.42,733.07,734.93,733.08,732.92,732.44,732.76,730.55,731.07,731.51,731.84,733.37,731.9,734.08,733.4,732.39,732.48,731.85,731.3,731.96,732.93,731.89,733.89,732.98,731.86,732.13,732.1,731.13,730.68,731.4,732.72,732.96,732.61,733.56,733.76,733.42,731.82,731.99,732.22,731.7,730.89,732.21,733.03,734.06,732.34,733.47,732.6,732.46,730.97,730.73,730.92,732.38,731.55,732.58,732.15,732.77,732.97,732.89,730.73,731,730.55,731.75,732.64,733.68,732.42,733.33,732.88,732.45,731.96,730.31,732.34,730.7,731.07,733.61,733.15,734.14,731.87,731.98,731.96,730.33,731.74,730.43,732.39,732.7,733.14,732.69,732.6,732.93,732,732.58,731.05,729.83,730.33,731.55],"laps":[[116.96,117.29,117.38,116.43,116.03,116.93,115.49,114.62,114.17,115.46,115.18,115.67,115.12,113.44,114.79,112.72,114.03,115.34,115.42,114.79,113.75,114.82,115.51,114.52,116.97,117.22,116.67,115.15,115.24,116.7,117.06,118.53,118.29,118.27,116.27,116.55,117.76,118.15,119.41,121.2,120.57,121.88,120.78,123.14,123.62,124.98,126.41,126.17,128,127.74,129.83,131.78,134.03,134.42,135.24,135.47,138.36,138.9,140.61,142.33,144.53,145.76,145.56,147.75,147.55,150.12,152.68,154.07,153.6,155.28,156.94,157.63,160.37,162.15,163.21,164.57,165.75,165.54,168.48,168.8,172.07,172.77,173.52,173.44,174.93,177.2,178.39,179.48,180.42,181.2,181.88,183.73,184.72,187.58,188.52,190.68,190.72,191.97,192.81,194.68,195.67,198.05,197.66,199.83,199.97,200.7,202.69,204.12,205.76,206.89,207.76,207.73,209.31,209.98,211.47,211.67,212.21,211.58,213.45,213.11,213.88,214.63,216.7,216.74,216.94,216.18,216.62,217.76,219.29,220.65,221.11,220.99,220.85,221.12,220.77,221.08,220.9,221,220.64,220.41,220.26,219.17,220.54,220.22,220.19,218.36,218.67,218.19,217.76,218.12,219.29,217.7,217.69,217.1,216.25,215.15,216.04,217.16,215.58,214.23,214.24,213.02,211.82,213.03,211.51,211.96,210.62,209.01,209.54,208.59,208.33,208.15,208.44,207.03,206.18,205.31,204.52,204.31,204.55,204.48,202.94,202.44,201.73,201.06,201.84,200.45,199.59,197.94,198.14,197.27,196.46,196.19,196.59,196.97,195.51,194.85,192.64,193.63,192.45,193.82,192.68,190.71,189.69,189.46,189.61,189.19,188.47,188.99,186.62,186.1,185.12,185.05,185.36,184.82,183.85,183.33,182.66,180.87,180.72,181.86,181.44,179.62,179.18,178.38,178.07,177.6,176.9,177.58,175.94,175.73,174.55,174.72,174.12],[117.9,119.16,118.06,119.37,118.93,117.93,118.32,117.63,116.85,118.32,118.85,117.19,118.12,115.92,117.16,117.09,116.73,116.93,118.4,117.44,117.09,118.37,118.21,118.85,119.75,120.06,119.98,119.99,118.43,119.77,119.88,121.41,120.44,122.27,121.18,121.15,121.59,122.27,124.16,125.16,125.83,128.13,128.42,129.93,132.85,134.82,136.44,136.97,139.46,141.41,144.63,146.84,150.28,154,156.75,159.01,161.39,165.5,170.7,175.56,180.13,182.49,186.65,190.87,194.33,201.64,207.29,212.75,213.42,215.69,215.57,216.62,215.52,214.38,211.97,206.55,203.22,198.21,195.55,191.45,187.53,182.84,178.49,178.68,179.54,180.94,181.76,183.42,184.08,185.31,186.61,188.01,190.41,192.37,193.15,195.98,196.15,197.38,197.36,200.63,201.64,204.84,206.17,207.06,207.81,209.09,211.34,213.58,213.17,214.33,213.74,213.82,215.84,215.77,216.95,217.52,219.39,218.72,217.93,219.13,218.9,219.78,221.93,221.46,223.01,221.72,222.37,223.49,224.5,225.74,225.38,226.64,224.63,225.97,223.97,226.01,225.59,225.18,224.73,224.36,223.83,222.88,224.78,224.74,223.98,222.54,222.69,222.55,221.56,222.59,223.05,222.33,222.36,220.58,220.25,221.2,220.57,221.95,221.49,220.35,219.92,219.3,218.81,219.3,218.37,216.91,216.13,215.57,214.76,213.93,213.96,213.98,212.54,210.63,209.69,208.35,209.53,209.3,208.26,206.68,206.24,205.98,204.34,204.76,205.19,203.76,203.42,202.61,200.98,200.98,200.7,200.7,199.88,200.14,198.56,197.84,196.41,196.09,196.5,196.88,195.77,194.67,192.28,193.4,192.1,192.71,192.65,191.91,189.08,188.8,187.79,187.39,187.78,187.74,187.23,185.38,184.91,184.75,183.31,183.08,183.04,182.57,182.35,180.77,179.73,180.3,178.74,179.35,179.08,177.26,176.53,176.86,175.94],[110.01,110.38,111.18,112.24,111.72,110.29,110.04,109.92,109.15,109.74,110.58,110.5,109.83,109.47,110.12,108.74,109.96,110.38,111.34,110.27,109.82,110.71,111.72,111.17,112.98,111.85,112.42,111.56,111.76,111.58,112.88,112.77,114.2,113.93,112.4,112.57,113.08,113.36,115.88,118.99,121.04,122.99,125.72,128.17,132.37,134.26,137.74,139.1,143.63,148.25,153.48,156.65,161.9,167.37,170.37,175.29,178.34,183.25,187.78,193.14,197.57,202.29,207.85,215.58,221.47,228.32,234.35,242.02,247.69,250.52,251.7,253.45,253.05,250.7,249.07,244.83,242.68,239.1,235.3,229.2,224.48,218.93,213.06,208.48,204.92,200.28,197.83,194.6,192.86,194.21,193.72,195.22,196.88,198.63,200.02,201.27,200.19,201.27,202.93,203.21,204.74,206.58,207.15,208.22,208.18,208.77,209.73,211.24,213.63,213.91,214.24,214.29,215.3,217.51,219.01,219.87,220.79,221.01,221.66,221.61,223.76,224.61,226.69,227.48,227.61,228.39,228.45,229.73,230.96,232.44,232.99,233.94,233.69,232.57,232.39,232.92,232.71,232.87,231.37,231.33,230.8,231.64,231.45,230.72,232.02,229.77,230.61,228.69,229.57,229.49,230.65,228.44,228.8,227.78,227.94,227.82,227.93,226.8,228.05,226.83,225.38,226.14,226.03,225.72,226.31,224.79,224.56,224.68,224.18,223.95,223.4,222.86,221.95,220,218.41,218.21,218.2,216.73,217.39,215.91,216.13,212.77,213.56,212.58,211.82,211.97,211.58,210.22,208.59,207.12,206.14,206.72,206.51,204.82,204.61,203.69,202.56,201.68,200.19,201.52,199.12,198.69,197.05,197.08,196.14,196.07,194.47,193.33,192.29,191.05,190.33,189.59,190.4,189.76,188.38,186.77,185.86,184.97,185.28,184.71,184.05,182.62,182.52,180.08,180.29,180.25,179.08,178.94,177.97,177.41,174.44,174.25,173.96]],"motion":{"sweep":true,"surge":true,"split":true,"reverse":true}};
function wrapPhase(p) {
  return ((p % 1) + 1) % 1;
}

function clamp(v, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutExpo(t) {
  t = clamp(t, 0, 1);
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutExpo(t) {
  t = clamp(t, 0, 1);
  if (t === 0 || t === 1) return t;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

function easeInOutQuint(t) {
  t = clamp(t, 0, 1);
  return t < 0.5
    ? 16 * t * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function easeOutQuart(t) {
  t = clamp(t, 0, 1);
  return 1 - Math.pow(1 - t, 4);
}

function beatPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return Math.sin(easeOutQuart(u) * (Math.PI * 0.5));
  }
  const u = (p - peak) / (t1 - peak);
  return 1 - easeInOutQuint(u);
}

function sharpPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return easeOutExpo(u) * Math.sin(u * Math.PI * 0.5);
  }
  const u = (p - peak) / (t1 - peak);
  return (1 - easeInOutQuint(u)) * Math.cos(u * Math.PI * 0.5);
}

function computeKineticState(pRaw) {
  const p = wrapPhase(pRaw);

  const surge = cfg.motion.surge ? sharpPulse(p, 0.13, 0.172, 0.26) : 0;
  const slashIntensity = cfg.motion.sweep ? beatPulse(p, 0.35, 0.445, 0.55) : 0;
  const splitIntensity = cfg.motion.split ? sharpPulse(p, 0.62, 0.658, 0.73) : 0;
  const counterIntensity = cfg.motion.reverse ? beatPulse(p, 0.80, 0.855, 0.93) : 0;

  let shakeX = 0;
  let shakeY = 0;
  let zoomKick = 0;

  if (surge > 0) {
    const u = (p - 0.13) / (0.26 - 0.13);
    const osc = Math.sin(u * Math.PI * 6);
    const osc2 = Math.cos(u * Math.PI * 9);
    shakeX += surge * (5.5 * osc + 2.5 * osc2);
    shakeY += surge * (-4.0 * osc2 + 2.0 * Math.sin(u * Math.PI * 11));
    zoomKick += surge * 0.016;
  }

  if (slashIntensity > 0) {
    const u = (p - 0.35) / (0.55 - 0.35);

    const whip = Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 8);
    shakeX += slashIntensity * (9.5 * whip + 3.2 * crisp);
    shakeY += slashIntensity * (7.0 * whip - 2.6 * Math.cos(u * Math.PI * 7));
    zoomKick += slashIntensity * 0.028;
  }

  if (splitIntensity > 0) {
    const u = (p - 0.62) / (0.73 - 0.62);

    const snap = Math.sin(u * Math.PI * 5);
    shakeX += splitIntensity * (8.5 * snap);
    shakeY += splitIntensity * (-2.2 * Math.sin(u * Math.PI * 8));
    zoomKick += splitIntensity * 0.014;
  }

  if (counterIntensity > 0) {
    const u = (p - 0.80) / (0.93 - 0.80);

    const whip = -Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 7);
    shakeX += counterIntensity * (7.5 * whip + 2.4 * crisp);
    shakeY += counterIntensity * (5.8 * whip + 2.0 * Math.cos(u * Math.PI * 6));
    zoomKick += counterIntensity * 0.020;
  }

  return {
    surge,
    slashIntensity,
    splitIntensity,
    counterIntensity,
    shakeX,
    shakeY,
    zoomKick,
  };
}


// Hand-drafted eyelids in the unrotated Maki 02 portrait's local coordinates.
// The aperture leaves the original iris visible. The frame and the cyan
// specular streaks are outside the painted envelope.
function paintMakiEyes(g,close) {
  if (!(close>0)) return;
  const t=Math.min(close,1),z=Math.min(1,t*5),opacity=z*z*(3-2*z),blend=(a,b)=>a+(b-a)*t;
  // Reuse a small antialiased tile and a soft-edged vignette for each lens.
  const tile=paintMakiEyes.tile||(paintMakiEyes.tile=document.createElement('canvas'));
  if(tile.width!==630){tile.width=630;tile.height=206}
  const parent=g;
  g=tile.getContext('2d');
  g.clearRect(0,0,tile.width,tile.height);
  g.save();g.scale(3,3);g.translate(-674,-276);
  g.save();
  g.translate(640,245);g.scale(1/6,1/6);
  const base=g.globalAlpha;
  const gradient=(a,b,c,d,...colors)=>{
    const h=g.createLinearGradient(a,b,c,d);
    for(const [p,x] of colors)h.addColorStop(p,x);
    return h;
  };
  const move=(x,y)=>{g.beginPath();g.moveTo(x,y)},C=(...v)=>g.bezierCurveTo(...v),Q=(...v)=>g.quadraticCurveTo(...v);
  const fill=(color,v=1)=>{g.globalAlpha=base*opacity*v;g.fillStyle=color;g.fill()};
  const stroke=(color,w,v=1)=>{g.globalAlpha=base*opacity*v;g.strokeStyle=color;g.lineWidth=w;g.stroke()};
  g.lineCap='round';g.lineJoin='round';
  for(let far=0;far<2;far++){
    g.save();
    if(far){
      // The tips above the upper rim disappear as the lashes rotate forward.
      move(1267,252);C(1300,250,1364,226,1414,221);g.lineTo(1416,197);
      Q(1340,194,1267,224);
      fill(gradient(1290,200,1382,230,[0,'#efbcaa'],[1,'#f0c0aa']),Math.min(1,t*3.4));
      move(1258,238);Q(1291,228,1341,226);stroke('#ad6853',5,.69);
      move(1043,414);C(1065,360,1134,308,1223,282);C(1301,260,1378,249,1418,241);
      g.lineTo(1413,319);Q(1378,389,1325,439);C(1237,473,1092,474,1038,452);g.closePath();
    }else{
      move(252,520);C(268,468,311,446,400,433);C(498,418,600,409,672,422);
      Q(703,443,721,498);Q(701,537,637,559);Q(447,626,268,573);g.closePath();
    }
    g.clip();
    const x0=far?1368:286,y0=far?blend(285,312):blend(495,510);
    const x3=far?1051:676,y3=far?439:504;
    // Curves run from temporal to nasal canthus. Lower lids rise only slightly.
    const U=far?[blend(1276,1332),blend(274,389),blend(1113,1223),blend(338,434)]:[blend(358,380),blend(447,554),blend(585,540),blend(422,554)];
    const D=far?[blend(1311,1332),blend(411,389),blend(1283,1223),blend(432,434)]:[blend(382,380),blend(580,554),blend(533,540),blend(562,554)];
    const arc=(p,offset=0)=>{move(x0,y0+offset);C(p[0],p[1]+offset,p[2],p[3]+offset,x3,y3+offset)};
    const point=(p,u)=>{
      let a=1-u,b=3*a*a*u,c=3*a*u*u;
      return [a*a*a*x0+b*p[0]+c*p[2]+u*u*u*x3,a*a*a*y0+b*p[1]+c*p[3]+u*u*u*y3];
    };
    // Lower lid and original lower lashes.
    arc(D,-1.5);
    if(far) {g.lineTo(1010,458);g.lineTo(1200,480);g.lineTo(1419,420);g.lineTo(1430,231)}
    else {g.lineTo(731,509);g.lineTo(729,620);g.lineTo(240,616);g.lineTo(240,462)}
    fill(far?gradient(1180,446,1400,338,[0,'#f0b7a3'],[.8,'#eeb6a0'],[1,'#e7aa90']):
      gradient(248,535,487,561,[0,'#a7695b'],[.16,'#ebb19d'],[.44,'#ebb09a'],[.74,'#efb49f'],[1,'#f2bba7']));
    arc(D,4);stroke('#b65d46',13,.16);
    arc(D);stroke('#924f43',6,.7-.26*t);
    for(const u of [.065,.108,.155,.218,.27,.33,.418,.51]){
      const [x,y]=point(D,u),l=(1-u)*24*(1-.66*t),dx=(far?1:-1)*l;
      move(x-5,y-3);Q(x+.62*dx,y+6,x+dx,y+l);Q(x+.48*dx,y+6,x+5,y-2);fill('#66332a',.72-.3*t);
    }
    // Upper lid: orbital shadow, central plane, curved crease, lash shadow.
    arc(U,2);
    if(far){g.lineTo(1012,447);g.lineTo(1002,230);g.lineTo(1444,209);g.lineTo(1423,279)}
    else {g.lineTo(702,508);g.lineTo(735,409);g.lineTo(490,383);g.lineTo(240,411);g.lineTo(236,506)}
    fill(far?gradient(1226,284,1267,396,[0,'#95594a'],[.25,'#c17b63'],[.6,'#e2a28a'],[.88,'#edb19a'],[1,'#e6a089']):gradient(464,411,475,542,[0,'#945649'],[.23,'#b6755f'],[.62,'#e5a08a'],[.85,'#efb29c'],[1,'#e5a189']));
    g.save();g.clip();
    g.fillStyle=far?gradient(1053,427,1370,290,[0,'#f7c1ad'],[.35,'#edb39d30'],[.7,'#efae9300'],[1,'#985446a0']):
      gradient(275,470,715,474,[0,'#6d392fbc'],[.34,'#94544300'],[.68,'#da987700'],[1,'#f1bda7']);
    g.globalAlpha=base*opacity;g.fillRect(far?1010:236,205,500,369);
    arc(U,-8);stroke('#813729',32,.16);arc(U,-5);stroke('#6c3129',17,.3);
    if(far){move(1084,391);C(1160,blend(301,353),1297,blend(254,302),1365,265)}
    else {move(271,465);C(365,blend(399,470),588,blend(376,436),666,465)}
    stroke('#804735',12,.2);stroke('#814636',5,.73);
    if(far){move(1094,395);C(1169,blend(318,369),1274,blend(282,331),1352,287)}
    else{move(354,472);C(380,blend(427,491),542,blend(400,464),618,466)}
    stroke('#ffdebd',8,.22*t);
    g.restore();
    // One tapered upper lash strip and rotating terminal lashes.
    const ink=far?gradient(1053,440,1344,319,[0,'#70352c'],[.23,'#231516'],[.69,'#160f11'],[1,'#231618']):
         gradient(292,500,676,475,[0,'#1b1214'],[.44,'#110e0e'],[.82,'#281716'],[1,'#64352b']);
    const thickness=blend(29,15);
    arc(U,3);
    if(far) {
      C(U[2]-6,U[3]-thickness*.55,U[0]-10,U[1]-thickness,1365,y0-thickness*.83);
      Q(1396,y0-thickness*.76,1415,y0+blend(-32,16));Q(1392,y0+9,1368,y0+3)
    }else{
      C(U[2]+4,U[3]-thickness*.75,U[0]-1,U[1]-thickness*1.3,283,y0-thickness*.89);
      Q(275,y0-thickness*.83,249,y0+blend(-29,12));Q(279,y0+4,286,y0+3)
    }
    fill(ink);stroke('#160f13',2.3,.81);
    for(const u of [.002,.057,.112,.159,.23,.286,.351,.45]) {
      const [x,y]=point(U,u),s=far?1:-1,len=(1-u*1.55)*54;
      move(x-s*8,y-7);Q(x+s*len*.29,y-12+13*t,x+s*len,y-18+len*(t*1.13-.33));
      Q(x+.48*s*len,y-6+10*t,x+s*1,y-15);fill('#190f10',.96);
    }
    // Restore the strand which passes in front of the left lens.
    if(!far){move(432,406);C(408,471,357,550,314,608);stroke('#703d2b',16,.27);stroke('#452822',10,.92);stroke('#271919',4,.71);
      move(393,539);Q(379,566,354,615);stroke('#aa6650',11,.28)}
    g.restore();
  }
  g.restore();g.restore();
  const mask=paintMakiEyes.mask||(paintMakiEyes.mask=document.createElement('canvas'));
  if(mask.width!==630){
    mask.width=630;mask.height=206;
    const h=mask.getContext('2d');
    h.fillStyle='#000';h.filter='blur(3px)';
    h.beginPath();
    h.ellipse(133,157,123,47,-.027,0,Math.PI*2);h.fill();
    h.beginPath();h.ellipse(517,81,111,55,-.414,0,Math.PI*2);h.fill();
    h.beginPath();h.ellipse(577,24,36,18,-.31,0,Math.PI*2);h.fill();
  }
  g.save();g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.restore();
  parent.save();parent.imageSmoothingEnabled=true;parent.imageSmoothingQuality="high";parent.drawImage(tile,674,276,210,206/3);parent.restore();
}

// Maki / 02. The transparent locks are sorted in the unrotated 1254-pixel master.
// Each crossing is shared by both locks but remains pegged at its deeper root.
function makeMakiHair(){
 const {sin,cos,exp,abs,floor,max,min,PI}=Math,TAU=2*PI;
 const sat=x=>max(0,min(1,x)),sm=(a,b,x)=>{let t=sat((x-a)/(b-a));return t*t*(3-2*t)};
 const panels=[
   ['body',0,0,1254,1254,0,0],
   ['arch',371,145,136,155,1262,8],
   ['loop',273,241,177,166,1410,8],
   ['filament',267,270,127,132,1600,8],
   ['lock',308,268,127,126,1740,8],
   ['tail',242,332,158,151,1262,190],
   ['flick',242,345,125,87,1432,190]
 ];
 const fence=[[157,491],[177,482],[191,471],[220,451],[236,442],[246,435],[252,432],[260,425],
  [268,420],[274,411],[280,409],[291,407],[303,405],[317,396],[339,378],[349,364],[358,351],[377,332],
  [390,328],[398,326],[406,321],[412,311],[428,302],[439,298],[444,294],[450,289],[462,284],[473,280]];
 function at(v,list=fence){
  let j=1;
  while(j<list.length-1&&list[j][0]<v)j++;
  const [x1,y1]=list[j-1],[x2,y2]=list[j];
  return y1+(v-x1)*(y2-y1)/(x2-x1);
 }
 const tracer=[[294,355],[301,334],[309,322],[318,312],[326,305],[337,296],[350,289],[360,286],[371,286],[378,288],[382,292],[387,296]];
 const divide=[[292,384],[298,369],[307,357],[319,345],[334,334],[349,327],[365,324],[379,326]];
 function separate(image){
   const canvas=document.createElement('canvas');canvas.width=canvas.height=4096;
   const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(image,0,0,2508,2508);
   const rect=g.getImageData(0,0,4096,980),a=new Uint32Array(rect.data.buffer);
   const offset={},border={};
   for(const [name,x,y,w,h,u,v] of panels){offset[name]=2*(u-x+(v-y)*4096);border[name]=[x,y,x+w,y+h]}
   // Fences travel along the transparent channels between the ink strokes.
   for(let y=158;y<473;y+=.5){
    const X=at(y),tr=at(y,tracer),d=at(y,divide);
    for(let x=238;x<X;x+=.5){
     const idx=2*(y*4096+x),px=a[idx];if(!(px>>>24))continue;
     let key;
     if((y<263&&x>=386)||(y<274&&x>=398))key='arch';
     else if(x>354&&y<273)key='loop';
     else if(y<365||(x<301&&y<387&&x>275)||(y<369&&x<329)){
       key='loop';
       if(y>=288&&y<390&&x<tr+4&&x>tr-5)key='filament';
       else if(y>290&&x>321&&x<d+7&&x>d-6)key='lock';
     }else if((x<283&&y<414)||(x<326&&y>=398&&y<408))key='flick';
     else key='tail';
     const [xmin,ymin,xmax,ymax]=border[key];
     if(x<xmin+2||x>xmax-3||y<ymin+2||y>ymax-3)continue;
     a[idx+offset[key]]=px;a[idx]=0;
    }
   }
   g.putImageData(rect,0,0);
   return canvas;
 }
 // Non-uniform pressure in the lee of the headset. Each strand has its own compliance,
 // damping, through-plane lag and curvature. Store a whole periodic orbit for seekability.
 const N=1350,S=9,L=(S+1)*4,dt=15/N;
 const wind=(a)=>.7*exp((cos(a-.51)-1)*9)+.84*exp((cos(a-2.12)-1)*7)
    +.49*exp((cos(a-3.03)-1)*16)+.97*exp((cos(a-3.94)-1)*12)
    +.71*exp((cos(a-5.24)-1)*6.2)-.34;
 const rods={};
 for(const [name,phase,lag,w0,gain] of [
    ['arch',.83,.015,22,7.9],['loop',1.53,.12,18,11.9],
    ['filament',3.3,-.02,24,16.8],['lock',5.2,.08,21,12.1],
    ['tail',2.16,.18,21,11.6],['flick',4.1,.10,26,15.2],['bulk',.23,.04,16,4.5]
 ]){
   const vec=()=>new Float64Array(S+1),q=vec(),v=vec(),z=vec(),vz=vec();
   const table=new Float32Array((N+1)*L),pose=new Float32Array(L);
   rods[name]={pose,table};
   for(let f=-270;f<N;f++){
     let bend=0,twist=0;
     for(let j=1;j<=S;j++){
       const s=j/S,angle=(f*dt-lag-s*.21)*TAU/15,omega=w0*(1.18-.26*s);
       const g=wind(angle),eddy=.43*sin(5*angle+.52*phase-2.1*s)+.33*sin(9*angle+.71*phase-1.9*s)+.24*sin(14*angle+phase-2.5*s)+.19*sin(21*angle+2*phase-4*s);
       const lift=(1.73*g+(.57+.55*s)*eddy),out=.76*sin(6*angle+phase*.75-1.7*s)+.4*sin(11*angle+phase-s*3)+.53*g;
       const tq=.56*q[j-1]+.44*lift,tz=.65*z[j-1]+.35*out;
       v[j]+=dt*omega*((tq-q[j])*omega-1.46*v[j]);q[j]+=v[j]*dt;
       vz[j]+=dt*omega*((tz-z[j])*omega-1.57*vz[j]);z[j]+=vz[j]*dt;
       bend+=q[j]/S;twist+=z[j]/S;
       if(f<0)continue;
       const a=f*L+j*4,release=sm(.06,.74,s);
       const flex=release*.11*sin(13*angle+phase-5.1*s);
       table[a]=-gain*(.68*bend+.26*twist+flex*.46);
       table[a+1]=-gain*(.88*bend-.19*twist+flex);
       table[a+2]=gain*(1.1*twist+.15*bend+flex);
       table[a+3]=.027*twist;
     }
   }
   table.copyWithin(N*L,0,L);
 }
 function advance(p){
   const t=(p-floor(p))*N,i=floor(t)*L,r=t%1;
   for(const {pose,table} of Object.values(rods))for(let j=0;j<L;j++)
     pose[j]=table[i+j]*(1-r)+r*table[i+L+j];
 }
 function bind(x,y,key){
    if(x>515||x<226||y<145||y>492)return null;
    const parts=[];
    function part(name,u,w){
     if(w<.0001||u<=0)return;
     const t=sat(u)*S,j=min(S-1,floor(t)),a=t-j;
     parts.push([rods[name].pose,4*j,w*(1-a),w*a])
    }
    // The crown and upper arch share two pinned ends. A small loose loop curls up behind it.
    const root=sm(163,236,y)*sm(474,420,x)*sm(280,243,y);
    const tip=sm(434,392,x)*sm(253,231,y)*sm(172,219,y);
    const lower=sm(248,322,y)*sm(388,335,y)*sm(421,327,x)*sm(391,342,y+.59*(x-300));
    const down=sm(368,412,y)*sm(323,267,x);
    const floating=sm(414,354,x)*sm(311,334,y)*sm(382,352,y);
    const arch=sm(177,219,y)*sm(263,232,y)*sm(448,413,x)*sm(453,422,x+max(0,y-227)*.92);
    if(key==='body'){
      part('bulk',(480-x)*.007,sm(190,265,y)*sm(405,356,y)*sm(474,384,x)*.31);
    }else{
      part('bulk',(480-x)*.007,sm(190,265,y)*sm(405,356,y)*sm(474,384,x)*.31);
      part('arch',min(1,(y-168)/67),arch*.55+tip*.46);
      part('loop',(426-x)/130,lower*.75);
      if(key==='filament')part('filament',(375-y)*-.008+.96,sm(338,389,y)*.74);
      if(key==='lock')part('lock',(403-x)/78,floating*.57*sm(363,338,y));
      if(key==='loop'||key==='filament'||key==='lock')part('loop',(386-x)/78,sm(376,309,x)*sm(326,281,y)*.3);
      if(key==='arch')part('arch',root,tip*.36);
      if(key==='tail'||key==='flick'){
         part('tail',max((341-x)/83,(y-399)/65),down*.90);
         if(key==='tail')part('tail',(y-398)/63,sm(418,455,y)*sm(300,270,x)*.49);
         if(key==='flick')part('flick',(307-x)/52,sm(287,258,x)*.86)
      }
    }
    return parts.length?parts:null
 }
 function offset(parts,d){
   let x=0,y=0,z=0,l=0;
   for(let i=0;i<parts.length;i++){
      const it=parts[i],p=it[0],j=it[1],a=it[2],b=it[3];
      x+=p[j]*a+p[j+4]*b;y+=p[j+1]*a+p[j+5]*b;
      z+=p[j+2]*a+p[j+6]*b;l+=p[j+3]*a+p[j+7]*b;
   }
   d[0]=x;d[1]=y;d[2]=z;d[3]=l;
 }
 return {panels,separate,bind,advance,offset};
}

// All action is computed in the rest coordinates of the approved portrait.
// Four breathing cycles and deterministic radio syllables share the same clock as the displays.
const TAU=2*Math.PI,PI=Math.PI,{sin,cos,abs,exp,max,min,sqrt}=Math,fract=x=>x-Math.floor(x);
const ss=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const gate=(t,a,b,c,d)=>ss(a,b,t)*(1-ss(c,d,t));
const bell=(t,c,s)=>Math.exp(-(((t-c)/s)**2));
const reply=t=>gate(t,1.82,2.025,3.88,4.14);
const voiceAt=t=>min(1,.83*bell(t,2.14,.095)+.58*bell(t,2.39,.075)+bell(t,2.67,.148)+.82*bell(t,3.16,.095)+.65*bell(t,3.44,.109));
const rxAt=t=>.80*bell(t,.49,.11)+.65*bell(t,.61,.06)+.94*bell(t,1.13,.13)+.42*bell(t,1.3,.07);
const taps=t=>reply(t)+.044*gate(t,2.01,2.05,2.06,2.15);
function performanceRig(hair){
 const lids=[[1.486,.075,.046,.145],[4.68,.09,.045,.17],[8.54,.08,.046,.153],[11.359,.088,.055,.149],[14.29,.08,.041,.145]];
 const lung=p=>{const a=TAU*p,w=4*a+.32*sin(a)+.17*sin(3*a);return (.5-.5*cos(w+.185*(1-cos(w))))*(.96+.04*cos(a))};
 let phase=-10,blink=0,breath=0,lift=0,talk=0,listen=0,press=0,angle=0,yaw=0,sway=0,wind=0,cloth=0,drift=0,nod=0,reset=0;
 const delta=new Float64Array(4);
 function update(p){
  if(p===phase)return;phase=p;
  const t=p*15,a=TAU*p;blink=0;
  for(const [v,d,h,u] of lids)if(t>v-d&&t<v+h+u){blink=gate(t,v-d,v,v+h,v+h+u);break}
  breath=lung(p);lift=lung(p-.012)-lung(-.012);
  listen=gate(t,.04,.68,1.74,2.32);press=taps(t);
  nod=gate(t,1.73,2.16,2.22,2.69)+.65*gate(t,3.65,4.12,4.24,4.96)+.45*gate(t,9.05,9.74,10.18,11.42);
  talk=voiceAt(t)*press;
  sway=sin(2*a)*.64+sin(3*a)*.36;
  yaw=.46*sin(a)+.54*sin(3*a)+.86*listen;
  angle=.009*sway+.011*listen-.0035*lift+.014*nod;
  drift=.64*sin(3*a)+.24*sin(7*a)+.12*sin(10*a);
  wind=.51*sin(4*a)+.28*sin(6*a)+.21*sin(9*a);
  cloth=.62*sin(5*a)+.38*sin(9*a);
  reset=gate(t,4.18,4.76,5.15,5.7);
  hair.advance(p);
 }
 const sq=x=>x*x;
 function bind(x,y,name){
  const sArm=ss(345,430,x)*ss(600,530,x)*ss(596,361,y);
  const skull=ss(584,432,y)*ss(253,392,x)*ss(991,878,x);
  const earSide=ss(465,360,y)*ss(510,408,x)*ss(220,288,x);
  const head=max(skull,sArm,earSide);
  const right=ss(715,921,x)*ss(631,880,y);
  const elbow=ss(705,933,x)*ss(514,779,y);
  const wrist=ss(855,1060,y)*right,grip=ss(995,1120,y)*right;
  const finger=ss(1101,1212,y)*ss(1040,1123,x);
  const elbowL=ss(440,248,x)*ss(420,790,y)*ss(1000,832,y);
  const thorax=ss(1085,634,y)*ss(283,467,x)*ss(945,754,x);
  const collar=ss(1070,562,y)*ss(112,340,x)*ss(1098,894,x);
  const side=ss(400,199,x)*ss(737,998,y)*ss(1142,1075,y);
  const flap=ss(878,1003,y)*ss(1177,1066,y)*ss(472,598,x)*ss(734,659,x);
  const mouth=ss(55,14,abs(x-791))*ss(34,8,abs(y-426));
  const chin=ss(85,39,abs(x-780))*ss(417,449,y)*ss(516,471,y);
  const wire=ss(196,139,x)*ss(716,844,y)*ss(1007,960,y);
  const volume=194*sqrt(max(0,1-sq((x-543)/389)-sq((y-694)/421)))*(1-head)+head*(109+138*sqrt(max(0,1-sq((x-692)/241)-sq((y-279)/256))))+grip*170+elbowL*100;
  return {x,y,head,thorax,collar,elbowL,sArm,elbow,right,wrist,grip,finger,side,flap,wire,chin,mouth,volume,drag:hair.bind(x,y,name)};
 }
 function project(v,d,i){
  const {x,y,head,thorax,collar,elbowL,sArm,elbow,right,wrist,grip,finger,side,flap,wire,chin,mouth,volume}=v;
  const spine=collar*(1-head)*(1-right);
  const hx=3.9*sway-2.7*lift+3.3*listen+3.1*nod-(y-463)*angle+.011*yaw*(volume-170);
  const hy=-6.15*lift+1.1*blink+2.7*listen+6.55*nod+(x-685)*angle+.006*nod*(volume-180);
  const tilt=ss(422,431,y);
  let dx=head*hx+spine*(2.15*sway-1.32*breath+(x-605)*.016*breath+2.6*press)+(1-head)*elbowL*(-3.7*listen+2.3*lift)+wire*3.9*wind;
  let dy=head*hy+spine*(-9.6*breath-1.8*press)-2.6*thorax*breath*(1-head)-.75*elbowL*breath;
  let dz=head*(3.5*lift+5.4*listen+2*nod)+(1-head)*(12.6*thorax+4.15*collar)*breath;
  // Inverse chain: elbow flexes; the fingertip stays in the key's local frame during contact.
  dx+=press*(-2.5*elbow+1.6*wrist-.85*grip-2.6*finger)+.94*drift*right*(1-press);
  dy+=press*(3.7*elbow+6.1*wrist+1.7*grip+10.1*finger)+(1-press)*(1.48*drift-2.2*reset)*wrist;
  dz-=press*(3*elbow+5*grip);
  dx+=.7*sArm*listen-.65*mouth*talk;
  dy+=talk*(mouth*(tilt*2.95-.64)+chin*.94);
  dx+=side*3.9*wind+flap*2.85*cloth;
  dy+=side*(1.9*cloth+breath)+flap*(1.7*wind-3.05*breath);
  dz+=flap*4.5*wind;
  let light=1+.008*thorax*breath+.022*flap*wind;
  if(v.drag){delta.fill(0);hair.offset(v.drag,delta);dx+=delta[0];dy+=delta[1];dz+=delta[2];light+=delta[3]||0}
  const k=1+dz/(3980-volume-dz);
  d[i]=624+(x+dx-624)*k;d[i+1]=596+(y+dy-596)*k;d[i+2]=volume+dz;d[i+3]=light;
 }
 const sample=new Float64Array(4);
 function point(x,y){project(bind(x,y,'body'),sample,0);return [sample[0],sample[1]]}
 return {bind,project,update,point,get phase(){return phase},get blink(){return blink},get breath(){return breath},get press(){return press}};
}

// Orthographic 3D skinned surfaces. All vertices are evaluated in the same rest coordinates as the two painted passes.
function liveSurface(motion,hair){
 const AW=2048,AH=2048,panels=hair.panels;
 const w=1254,h=1254,pad=40,ow=w+pad*2,oh=h+pad*2;
 const bx=660,by=259,bw=236,bh=108;
 // A 4 x 9 expression atlas is compiled before the performance. No GPU upload during blinks.
 const lids=blank(bw*8,bh*18),lg=lids.getContext('2d');
 for(let n=1;n<36;n++){
   lg.setTransform(2,0,0,2,2*(bw*(n%4)-bx),2*(bh*Math.floor(n/4)-by));
   paintMakiEyes(lg,n/35);
 }
 let lidFrame=0;
 // Compact the transparent space away before binding. Colour and line plates use identical topology.
 const colorMap=hair.separate(A.portrait.img),lineMap=hair.separate(A.blueprint.img);
 const bindings=[],tex=[],tri=[],rest=[],slices=[];
 const occupancy=[colorMap,lineMap].map(c=>{const b=blank(AW,AH).getContext('2d',{willReadFrequently:true});b.drawImage(c,0,0,AW,AH);return b.getImageData(0,0,AW,AH).data});
 function has(x,y,r,t){
   for(let j=y;j<t;j++)for(let i=(j*AW+x)*4+3,e=(j*AW+r)*4+3;i<e;i+=4)if(occupancy[0][i]|occupancy[1][i])return true;
   return false;
 }
 for(const [name,x,y,mw,mh,tx,ty] of panels){
  const step=name==='body'?0:8;
  const axis=(a,n,fn)=>{let t=[];for(let u=a;u<a+n;u+=fn(u))t.push(u);t.push(a+n);return t};
  const xx=axis(x,mw,x=>step||(x<240?16:x<630?10:x<923?8:12)),yy=axis(y,mh,y=>step||(y<380?10:y<480?5:y<1030?16:11));
  const cols=xx.length,index=[],start=tri.length;
  function id(i,j){
    let k=i+j*cols;
    if(index[k]===undefined){
      const X=xx[i],Y=yy[j];index[k]=bindings.length;
      bindings.push(motion.bind(X,Y,name));tex.push(X-x+tx,Y-y+ty);rest.push(X,Y)
    }
    return index[k];
  }
  for(let j=0;j<yy.length-1;j++)for(let i=0;i<cols-1;i++){
    if(!has(Math.max(0,xx[i]-x+tx-1),Math.max(0,yy[j]-y+ty-1),xx[i+1]-x+tx+1,yy[j+1]-y+ty+1))continue;
    const a=id(i,j),b=id(i+1,j),c=id(i,j+1),d=id(i+1,j+1);
    if((i+j)%2===0)tri.push(a,b,c,c,b,d);else tri.push(a,b,d,a,d,c)
  }
  slices.push({name,start,end:tri.length});
 }
 occupancy.length=0;
 const uv=new Float32Array(tex),indices=new Uint16Array(tri),xyz=new Float32Array(4*bindings.length);
 let sampled=-1;
 function sample(p){
  if(p===sampled)return;sampled=p;
  motion.update(p);
  for(let i=0;i<bindings.length;i++)motion.project(bindings[i],xyz,i*4);
  lidFrame=Math.round(35*motion.blink)
 }
 function gpu(){
  const canvas=blank(ow*2,oh*2);
  const gl=(!new URLSearchParams(location.search).has('cpu'))&&canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!gl)return;
  const shader=(what,source)=>{
    const s=gl.createShader(what);gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;
  };
  const pr=gl.createProgram();
  gl.attachShader(pr,shader(gl.VERTEX_SHADER,`#version 300 es
  precision highp float;
  layout(location=0) in vec4 position;
  layout(location=1) in vec2 texCoord;
  out vec2 vUV;
  out float fresnel;
  void main(){
   gl_Position=vec4((position.x+40.)/1334.*2.-1.,1.-(position.y+40.)/1334.*2.,-position.z/500.,1.);
   vUV=texCoord;fresnel=position.w;
  }`));
  gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  in vec2 vUV;
  in float fresnel;
  uniform sampler2D artwork;
  uniform sampler2D eyelashes;
  uniform vec2 lidUV;
  uniform bool blueprint;
  out vec4 frag;
  void main(){
   
   vec2 a=floor(vUV*2.-.5)+.5,f=vUV*2.-a;
   vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),wm=w1+w2,mid=a+w2/wm;
   vec3 X=vec3(a.x-1.,mid.x,a.x+2.)/4096.,Y=vec3(a.y-1.,mid.y,a.y+2.)/4096.,wx=vec3(w0.x,wm.x,w3.x),wy=vec3(w0.y,wm.y,w3.y);
   vec4 color=vec4(0.);
   for(int j=0;j<3;j++)for(int i=0;i<3;i++)color+=texture(artwork,vec2(X[i],Y[j]))*wx[i]*wy[j];
   color.a=clamp(color.a,0.,1.);color.rgb=clamp(color.rgb,vec3(0.),vec3(color.a));
   if(vUV.x>660. && vUV.x<896. && vUV.y>259. && vUV.y<367.){
    vec4 lid=texture(eyelashes,(lidUV+(vUV-vec2(660.,259.))/vec2(236.,108.))/vec2(4.,9.));
    color=lid+color*(1.-lid.a);
   }
   if(!blueprint)color.rgb*=fresnel;
   frag=color;
  }`));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  function attr(location,size,data,usage){
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,usage);
    gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,size,gl.FLOAT,false,0,0);return buf;
  }
  attr(1,2,uv,gl.STATIC_DRAW);attr(0,4,xyz,gl.DYNAMIC_DRAW);
  const ix=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  const tex2=(src)=>{
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    return t;
  };
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const color=tex2(colorMap),blue=tex2(lineMap);
  gl.activeTexture(gl.TEXTURE1);tex2(lids);
  gl.uniform1i(gl.getUniformLocation(pr,'artwork'),0);gl.uniform1i(gl.getUniformLocation(pr,'eyelashes'),1);
  const lidUV=gl.getUniformLocation(pr,'lidUV'),blueprint=gl.getUniformLocation(pr,'blueprint');
  gl.activeTexture(gl.TEXTURE0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.disable(gl.DITHER);
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);
  let lost=false;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
  return (p,ink)=>{
   if(lost||gl.isContextLost())return null;
   gl.clear(gl.COLOR_BUFFER_BIT);
   const cell=ink?0:lidFrame;
   gl.uniform2f(lidUV,cell%4,Math.floor(cell/4));gl.uniform1i(blueprint,ink?1:0);
   gl.bindTexture(gl.TEXTURE_2D,ink?blue:color);gl.bufferSubData(gl.ARRAY_BUFFER,0,xyz);
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   return canvas
  };
 }
 // CPU renderer follows the very same triangle mesh on devices without WebGL. Fixed-point bilinear sampling.
 function software(){
  const size=typeof devicePixelRatio==='number'?Math.min(1,Math.max(.62,V.width/2420)):1;
  const canvas=blank(Math.round(ow*size),Math.round(oh*size)),g=canvas.getContext('2d',{willReadFrequently:true});
  const dw=canvas.width,dh=canvas.height,sx=dw/ow,sy=dh/oh;
  const pic=g.createImageData(dw,dh),dest=new Uint32Array(pic.data.buffer);
  const readSource=image=>{
    const c=blank(AW+1,AH+1),brush=c.getContext('2d',{willReadFrequently:true});brush.drawImage(image,0,0);
    return new Uint32Array(brush.getImageData(0,0,AW+1,AH+1).data.buffer);
  };
  const normal=readSource(colorMap),negative=readSource(lineMap),stride=AW+1;
  const tile=blank(bw,bh),tg=tile.getContext('2d',{willReadFrequently:true}),patch=[];
  for(let i=1;i<36;i++){
   tg.drawImage(A.portrait.img,bx,by,bw,bh,0,0,bw,bh);
   tg.drawImage(lids,(i%4)*bw*2,Math.floor(i/4)*bh*2,bw*2,bh*2,0,0,bw,bh);
   patch[i]=new Uint32Array(tg.getImageData(0,0,bw,bh).data.buffer);
  }
  function mix(a,b,k){
   const inv=256-k,m=16711935;
   return (((((a&m)*inv+(b&m)*k)>>>8)&m)|(((a>>>8&m)*inv+(b>>>8&m)*k)&0xff00ff00))>>>0;
  }
  function over(f,b){
   const top=f>>>24,back=b>>>24;
   if(top===255||!back)return f;if(!top)return b;
   const out=top+((back*(255-top)+127)/255|0);
   return (mix(b,f,Math.min(256,(top*256/out+.5)|0))&0xffffff)|(out<<24);
  }
  const mask=0xff000000;
  const xy=new Float32Array(uv.length);
  function raster(t,src){
    let ai=indices[t]*2,bi=indices[t+1]*2,ci=indices[t+2]*2;
    if(xy[bi+1]<xy[ai+1]){const k=ai;ai=bi;bi=k}
    if(xy[ci+1]<xy[ai+1]){const k=ai;ai=ci;ci=k}
    if(xy[ci+1]<xy[bi+1]){const k=bi;bi=ci;ci=k}
    const ax=xy[ai],ay=xy[ai+1],bx=xy[bi],by=xy[bi+1],cx=xy[ci],cy=xy[ci+1];
    const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay;
    let det=dx1*dy2-dx2*dy1;if(Math.abs(det)<.000001)return;
    const u0=uv[ai]-.5,v0=uv[ai+1]-.5,du1=uv[bi]-uv[ai],du2=uv[ci]-uv[ai],dv1=uv[bi+1]-uv[ai+1],dv2=uv[ci+1]-uv[ai+1];
    const ux=(du1*dy2-du2*dy1)/det,uy=(du2*dx1-du1*dx2)/det,vx=(dv1*dy2-dv2*dy1)/det,vy=(dv2*dx1-dv1*dx2)/det;
    for(let y=Math.max(0,Math.ceil(ay));y<cy&&y<dh;y++){
     const r=ax+dx2*(y-ay)/dy2,l=y<by?ax+dx1*(y-ay)/dy1:bx+(cx-bx)*(y-by)/(cy-by);
     const left=Math.max(0,Math.ceil(Math.min(l,r))),right=Math.min(dw,Math.ceil(Math.max(l,r)));
     let u=u0+(left-ax)*ux+(y-ay)*uy,v=v0+(left-ax)*vx+(y-ay)*vy;
     for(let j=y*dw+left,end=y*dw+right;j<end;j++,u+=ux,v+=vx){
      const x0=u|0,y0=v|0,k=y0*stride+x0,fx=((u-x0)*256)|0,fy=((v-y0)*256)|0;
      const a=src[k],b=src[k+1],c=src[k+stride],d=src[k+stride+1];
      if(!((a|b|c|d)&mask))continue;
      if((a&b&c&d)>>>24===255)dest[j]=mix(mix(a,b,fx),mix(c,d,fx),fy);
      else{const fade=(a>>>24)?a:((b>>>24)?b:((c>>>24)?c:d));
       const bridge=n=>(n>>>24)?n:fade&0xffffff;
       dest[j]=over(mix(mix(bridge(a),bridge(b),fx),mix(bridge(c),bridge(d),fx),fy),dest[j])}
     }
    }
  }
  const orig=normal.slice(by*stride,(by+bh)*stride);
  let blinked=false;
  return (p,ink)=>{
    const src=ink?negative:normal;
    if(!ink&&(blinked||lidFrame>0)){
      normal.set(orig,by*stride);blinked=lidFrame>0;
      if(blinked){
       const a=patch[lidFrame];
       for(let v=0;v<bh;v++)normal.set(a.subarray(v*bw,(v+1)*bw),(by+v)*stride+bx);
      }
    }
    for(let i=0,k=0;i<xyz.length;i+=4,k+=2){xy[k]=(xyz[i]+pad)*sx-.5;xy[k+1]=(xyz[i+1]+pad)*sy-.5}
    dest.fill(0);
    for(let k=0;k<indices.length;k+=3)raster(k,src);
    g.putImageData(pic,0,0);return canvas;
  };
 }
 let engine=null,soft=false;
 engine=gpu();if(!engine)throw Error('WebGL2 required for 4K');
 if(!engine){engine=software();soft=true}
 const cache=[null,null],frames=[-1,-1],chan=[null,null];
 function render(p,ink){
    const n=ink?1:0;
    if(frames[n]===p&&cache[n])return cache[n];
    sample(p);
    let source=engine(p,ink);
    if(!source)throw Error('Surface lost');
    if(!cache[n]){
      cache[n]=blank(source.width,source.height);chan[n]=cache[n].getContext('2d');
    }
    const g=chan[n],plate=cache[n];
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.drawImage(source,0,0,plate.width,plate.height);
    g.globalCompositeOperation='source-over';
    g.setTransform(plate.width/ow,0,0,plate.height/oh,plate.width*pad/ow,plate.height*pad/oh);

    frames[n]=p;
    return plate;
 }
 return {render,pad,w,h,ow,oh,get renderer(){return soft?'raster':'webgl2'}};
}

const W=1920,H=1080,A=Object.create(null);
const blank=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let ice='#9AF5E8',sea='#3dbab9',scarlet='#fa5248',paper='#f1ebde',carbon='#0b1c2b',white='#f1fffe',blue='#6ad9ff';
let rig,body,dust,grain,glyphs,inkShadow,ghostA,ghostB;
function tint(src,color,k=1){
 const c=blank(Math.round(src.width*k),Math.round(src.height*k)),g=c.getContext('2d');
 g.drawImage(src,0,0,c.width,c.height);g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
 return c
}
function haze(color){
 const c=blank(100,100),g=c.getContext('2d'),v=g.createRadialGradient(50,50,0,50,50,50);
 v.addColorStop(0,color);v.addColorStop(.2,color+'77');v.addColorStop(.6,color+'20');v.addColorStop(1,color+'00');
 g.fillStyle=v;g.fillRect(0,0,100,100);return c
}
async function prepare(){
 await Promise.all(Object.entries(textures).map(async([key,[x,y,w,h,u]])=>{
  A[key]={x,y,w,h,img:await bitmap(key,u)};
 }));
 const hair=makeMakiHair();body=performanceRig(hair);if(A.portrait)rig=liveSurface(body,hair);
 for(const [key,c] of [['ice',ice],['red',scarlet],['white',white]])A[key]={img:haze(c)};
 for(const [key,c] of [['icy',ice],['hot','#c73c3b']])A[key]={...A.title,img:tint(A.title.img,c)};
 const m=blank(256,256),g=m.getContext('2d'),a=g.createImageData(256,256);let seed=4037;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let i=0;i<a.data.length;i+=4){const col=rnd()<.5?0:255;a.data[i]=a.data[i+1]=a.data[i+2]=col;a.data[i+3]=Math.round(rnd()*6)}
 g.putImageData(a,0,0);grain=ctx.createPattern(m,'repeat');grain.setTransform(new DOMMatrix().scale(.5,.5));
 dust=Array.from({length:45},(_,j)=>[rnd()*2048,rnd()*1260,rnd(),(j%3)+1]);
 glyphs=Array.from({length:125},(_,i)=>{let h=1+(.18+Math.pow(rnd(),1.45))*(15*bell(i,13,6)+11*bell(i,27,4)+21*bell(i,65,8)+6*bell(i,76,11)+12*bell(i,103,4)+8*bell(i,116,5));return [h,.64+.5*rnd()]});
 inkShadow=blank(1836,1836);ghostA=blank(984,984);ghostB=blank(984,984);
}
function plate(g,key,dx=0,dy=0){
 const s=A[key];g.drawImage(kit.plate(key,s),s.x+dx,s.y+dy,s.w,s.h)
}
const box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
function line(g,x,y,X,Y,c,w=1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function ring(g,x,y,r,c,w=1,a=0,b=TAU){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()}
function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function label(g,s,x,y,size,c,align='left'){g.fillStyle=c;g.font='bold '+size+'px Consolas, monospace';g.textAlign=align;g.fillText(s,x,y)}
function shine(g,x,y,r,a,key='ice'){
 if(a<=.002)return;g.save();g.globalAlpha*=clamp(a);g.globalCompositeOperation='lighter';g.drawImage(A[key].img,x-r,y-r,2*r,2*r);g.restore()
}
function glint(g,x,y,k,c=white){
 if(k<.01)return;g.save();g.translate(x,y);g.rotate(-.16);g.globalAlpha*=min(1,k*.9);
 g.fillStyle=c;g.beginPath();
 for(let i=0;i<8;i++){const a=i*PI/4;g.lineTo(cos(a)*k*(i%2?1.55:14),sin(a)*k*(i%2?1.34:9))}
 g.closePath();g.fill();g.restore();shine(g,x,y,23*k,k*.46)
}
function pathVals(v,origin,step,x){const k=clamp((x-origin)/step,0,v.length-1.0001),j=k|0;return v[j]+(v[j+1]-v[j])*(k-j)}
const plotVals=(v,x)=>pathVals(v,-2,2,x),inkVals=(v,x)=>pathVals(v,78,3,x);
const facePoint=(x,y)=>{const [u,v]=body.point(x,y),a=-10.25*PI/180;return [515+.85*((u-627)*cos(a)-(v-627)*sin(a)),575+.85*((v-627)*cos(a)+(u-627)*sin(a))]};
function tape(g,s){
 const {p,a,hit,X,b}=s;
 g.save();
 g.beginPath();g.moveTo(0,0);g.lineTo(630,0);g.lineTo(1520,903);g.lineTo(0,910);g.closePath();g.clip();
 plate(g,'n37',-32*sin(a)-13*hit,7*sin(2*a));
 const x=1100-1350*fract(3*p+.12);
 const m=clamp((x+30)/135)*clamp((1000-x)/142);
 if(m>.001){
  g.save();g.beginPath();g.moveTo(0,118);g.lineTo(625,118);g.lineTo(958,451);g.lineTo(958,777);g.lineTo(225,777);g.lineTo(0,582);g.closePath();g.clip();
  const grd=g.createLinearGradient(x,0,x+142,0);grd.addColorStop(0,'#a2fff133');grd.addColorStop(1,'#98fff000');
  g.globalAlpha=.58*m;box(g,x,118,145,665,grd);box(g,x,118,1.6,660,ice);
  for(const [v,c] of [[cfg.speed,ice],[cfg.brake,blue]]){
   const y=plotVals(v,x);g.globalAlpha=.84*m;ring(g,x,y,10,c,1.2);dot(g,x,y,3.3,white);shine(g,x,y,35,.7);
   g.globalAlpha=.88*m;g.beginPath();g.strokeStyle=white;g.lineWidth=2;
   for(let j=0;j<67;j+=2)g.lineTo(x+j,plotVals(v,x+j));
   g.stroke()
  }
  g.restore()
 }
 g.globalAlpha=.88+.12*sin(5*a);plate(g,'plot');g.restore();
 g.save();g.translate(633,0);g.rotate(PI/4);g.beginPath();g.rect(-24,-20,1124,52);g.clip();
 for(let i=0;i<3;i++){
   const q=fract(p*(2+i)+i*.31),l=125+90*i;
   box(g,1162-q*1570,-15+i*8,l,3.3,[sea,carbon,scarlet][i])
 }
 g.restore();
 g.save();g.translate(-5,719);g.rotate(PI/4);g.globalAlpha=.86;
 for(let j=0;j<11;j++){
  const u=fract((j+1)/11-p);g.globalAlpha=.8*sin(u*PI)**2;g.strokeStyle=ice;g.lineWidth=2;g.beginPath();g.moveTo(500*u+8,-19);g.lineTo(500*u-2,-11);g.lineTo(500*u+8,-3);g.stroke()
 }
 g.restore();plate(g,'legend');
 g.save();g.globalAlpha=.57+.38*cos(9*a);box(g,65,54,34,7,b?white:ice);g.restore();
 if(b){
   g.save();g.globalAlpha=.33;g.strokeStyle='#41b9df';g.lineWidth=.77;g.beginPath();
   for(let i=0;i<W;i+=40){g.moveTo(i,0);g.lineTo(i,H)}for(let j=0;j<H;j+=40){g.moveTo(0,j);g.lineTo(W,j)}g.stroke();
   g.globalAlpha=.65;
   for(let j=0;j<5;j++){const r=304+22*j;ring(g,515,395,r,ice,.9,-a*(1+j%2)+j,-a*(1+j%2)+j+PI*.54)}
   g.restore()
 }
}
function radio(g,s){
 const {a,p,t,b,tx,rx,amp,hit,burst}=s;
 plate(g,'voice');
 const u=t<1.75?ss(.05,1.73,t)*42:42+ss(1.93,3.8,t)*83;
 g.save();
 for(let i=0;i<125;i++){
  const [h,r]=glyphs[i],v=i<42?rx:amp;
  const wave=.92+.33*sin(10*a+i*.434)+.15*cos(18*a-i*.218);
  const level=h*(wave+.58*v+.24*hit)+.85;
  const active=bell(i,u,11)*gate(t,.08,.28,3.63,3.97);
  g.globalAlpha=clamp(.58+.35*wave+active);box(g,1391+i*1.93,605-level,1.22,level*(1+r),active>.4?white:i<42?'#91b7c3':ice);
 }
 const x=1391+u*1.93,z=gate(t,.08,.31,3.66,4.07);
 g.globalAlpha=.7;line(g,1473.5,583,1473.5,626,ice);g.beginPath();g.moveTo(1469,574);g.lineTo(1478,574);g.lineTo(1473.5,581);g.fillStyle=ice;g.fill();
 g.globalAlpha=z;box(g,x,580,1.8,51,paper);shine(g,x,605,55,.75);g.restore();
 const color=tx>.45?scarlet:ice;
 dot(g,1395,666,4.2,color);g.save();
 for(let j=0;j<2;j++){const f=fract(p*7+j*.5);g.globalAlpha=(1-f)**2*(.66+tx*.34);ring(g,1395,666,5+f*(14+tx*15),color,1.6)}
 g.restore();
 shine(g,1395,666,20+16*amp,.21+.52*amp,tx>.45?'red':'ice');
 if(tx>.001){
  g.save();g.globalAlpha=.76*tx;
  const w=ss(2,3.58,t)*383;
  box(g,1458,686,w,1.7,ice);box(g,1457+w,684,3,5,paper);g.restore()
 }
}
function credits(g,s){
 const {p,a,X,b,burst,hit}=s;
 plate(g,'team');
 if(burst>.015&&!b){
   g.save();g.beginPath();g.rect(1129,220,738,186);g.clip();g.globalAlpha=.54*burst;plate(g,'icy',11*burst,-2);plate(g,'hot',-12*burst,4);g.restore()
 }
 plate(g,'title'+X);
 if(burst>.1&&!b){g.save();g.beginPath();g.rect(1142,290,710,5);g.rect(1142,354,710,9);g.clip();plate(g,'title',-16*burst);g.restore()}
 g.save();g.beginPath();g.rect(1216,496,627,8);g.clip();
 for(let i=0;i<2;i++){
  const x=1842-626*fract(4*p)+i*626;
  box(g,x-141,498.3,111,3.25,ice);box(g,x-22,498.3,22,3.25,paper);
 }
 g.restore();
 const u=fract(p*5);g.save();g.globalAlpha=sin(u*PI)**2;box(g,1870,205+300*(1-u),10,3,ice);g.restore();
 g.save();g.globalAlpha=(.35+.5*hit)*sin(PI*fract(4*p))**2;box(g,1146+129*fract(4*p),54,2,21,ice);g.restore();
 radio(g,s)
}
function journal(g,s){
 const {a,t,p,b,X,hit}=s;
 const dx=-4.7*(1-cos(a))-6*hit,dy=-4*(1-cos(2*a))-5*hit;
 const f=fract(2*p+.46),m=sin(PI*f)**2;
 g.save();g.translate(dx,dy);plate(g,'note'+X);
 g.save();g.translate(1241,821);g.rotate(-5.7*PI/180);
 let x=78+605*f;
 g.globalAlpha=.79*m;line(g,x,81,x,281,b?ice:'#184c5b',1);
 cfg.laps.forEach((v,j)=>{const y=inkVals(v,x);dot(g,x,y,4.5,b?[white,ice,scarlet][j]:['#152632','#115998','#bf2426'][j]);dot(g,x,y,1.7,b?carbon:paper)});
 g.restore();
 g.translate(1575,976);g.rotate(.012*sin(2*a)-.009*hit);g.translate(-1575,-976);
 plate(g,'pen'+X,5*sin(2*a),2.2*sin(3*a)-4.1*hit);
 glint(g,1576+5*sin(2*a),976+2.2*sin(3*a)-4*hit,1.23*bell(t,5,.24)+1.02*bell(t,11.37,.25));
 g.restore()
}
function consoleDeck(g,s){
 const {t,tx,amp,X,b}=s;plate(g,'ptt'+X);
 const touch=ss(.49,.98,tx);
 if(!b&&touch>.001){
  g.save();g.globalAlpha=touch;g.translate(992.5,1019.7);g.rotate(-.035);g.transform(1,0,-.15,1,0,0);
  g.fillStyle='#101b24';g.beginPath();g.roundRect(-1,-1.7,87.5,36.5,4.2);g.fill();
  g.translate(0,3.2*touch);
  const v=g.createLinearGradient(0,0,0,31);v.addColorStop(0,'#fff4c9');v.addColorStop(.14,'#ffd58e');v.addColorStop(1,'#eb875b');
  g.fillStyle=v;g.strokeStyle='#fff4d0';g.lineWidth=1.4;g.beginPath();g.roundRect(0,0,84,29.6,4);g.fill();g.stroke();
  g.fillStyle='#241d22';g.textAlign='center';g.font='1000 14px Arial Black,Arial';g.fillText('RADIO',42,20);
  g.restore();
  shine(g,1033,1035,76,.23*touch+.23*amp,'red');box(g,958,996,6,5,scarlet)
 }
}


function recolor(c,src,color){
 const g=c.getContext('2d');
 g.globalCompositeOperation='copy';g.drawImage(src,0,0,c.width,c.height);
 g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
}
function actor(g,s){kit.actor(index,g,s.p,s.b,s.k,()=>paintRig(g,s))}
function paintRig(g,s){
 const {p,b,a,burst,hit,amp,t,tx}=s,img=rig.render(p,b);
 g.save();g.translate(515,575);g.rotate(-10.25*PI/180);g.scale(.85,.85);g.translate(-627,-627);
 const whole=(u,x=0,y=0)=>g.drawImage(u,x-40,y-40,1334,1334);
 if(!b){
   recolor(inkShadow,img,'#020b16');
   g.globalAlpha=.50;whole(inkShadow,6,7);
   recolor(ghostA,img,'#64e6db');
   g.save();g.beginPath();g.rect(-30,392,1320,957);g.clip();g.globalAlpha=.72;whole(ghostA,-7.3,3.4);g.restore();
   recolor(inkShadow,img,'#f3e8d8');g.globalAlpha=.61;
   whole(inkShadow,-1.55,.2);whole(inkShadow,1.55,-.3);
   if(burst>.035){
    recolor(ghostB,img,'#ee4945');
    g.globalAlpha=.49*burst;whole(ghostB,-14*burst,7*burst);g.globalAlpha=.6*burst;whole(ghostA,18*burst,-5*burst)
   }
 }
 g.globalAlpha=1;whole(img);
 if(burst>.14&&!b){
  for(const [y,h,o,dir] of [[141,16,9,-1],[510,18,8,1],[697,14,15,-1],[897,10,12,1],[1090,26,16,-1]]){
   const j=dir*o*burst*cos(23*a+y);
   g.save();g.globalAlpha=.87*burst;g.beginPath();g.rect(0,y,y>950?788:1254,h);g.clip();whole(img,j,0);g.restore()
  }
 }
 g.restore();
 if(!b){
   const flash=gate(t,3.94,4.18,4.69,4.89)+gate(t,10.98,11.14,11.61,11.81);
   if(flash>.001){
    const u=t<6?ss(3.94,4.93,t):ss(10.98,11.84,t);
    for(const [x,y,j] of [[767,341,.15],[878,315,0]]){
      const r=clamp((u-j)/.83),[gx,gy]=facePoint(x-71*r,y+12*r);glint(g,gx,gy,.92*flash*sin(PI*r));
    }
   }
   const [mx,my]=facePoint(838,460);shine(g,mx,my,26,.16*tx+.24*amp);
   const [hx,hy]=facePoint(558,241);
   glint(g,hx,hy,1.16*bell(t,1.14,.185)+.98*bell(t,8.922,.16));
 }
}
function calibration(g,s){if(kit.replaced(index))return;
 const [x,y]=kit.coord(index,facePoint(530,292));
 g.save();g.globalAlpha=.7;
 const w=-s.a*2,rr=122+3*sin(s.a*6);
 for(let i=0;i<48;i++){
  const q=i*TAU/48+w;if(cos(q)>.65)continue;
  line(g,x+rr*cos(q),y+rr*sin(q),x+(rr+(i%6?4:11))*cos(q),y+(rr+(i%6?4:11))*sin(q),ice,i%6?1:1.8)
 }
 ring(g,x,y,rr+17,blue,1,1.4,4.76);
 line(g,x-90,y-92,188,158,ice,1.3);line(g,188,158,62,158,ice,1.3);dot(g,188,158,3.7,white);
 label(g,'CH 01  /  '+kit.project.text.number,65,149,14,ice);
 g.restore();
 const [u,v]=kit.coord(index,facePoint(1137,1237));
 g.save();g.globalAlpha=.92;ring(g,u,v,27,ice,1,-.88,.82*PI);ring(g,u,v,31,ice,1,3,4);
 line(g,u+18,v-22,1112,905,ice);line(g,1112,905,1181,905,ice);
 label(g,'PTT',1116,896,20,white);dot(g,1112,905,3.8,scarlet);g.restore()
}
function rasterMarks(g,s){
 const {p,a,t,hit,b}=s;
 for(const [x0,y0,z,f] of dust){
   const x=fract(x0/2048-p*f)*2048-64,y=fract(y0/1260-p*f)*1260-90;
   if(x>1090&&y<802)continue;
   const w=.5+.5*sin(4*a+x0);
   if(x>190&&x<834&&y<631)continue;
   g.save();g.globalAlpha=(.14+hit*.28)*w;const l=1.7+z*6;
   line(g,x,y,x+l,y+l,ice,z*1.7+.6);g.restore()
 }
 for(const [x,y,off] of [[1022,521,1],[1108,715,3],[84,483,5],[1801,151,6]]){
  g.save();g.translate(x+6*sin(a*2+off),y+5*sin(3*a+off));if(signalOn&&off===3){g.restore();continue};g.rotate(a+off);
  g.globalAlpha=.46+.28*sin(4*a+off);g.lineWidth=1.42;g.strokeStyle=ice;g.strokeRect(-4.2,-4.2,8.4,8.4);g.restore()
 }
}

// Shiranami B1 / pit-wall signal. A deterministic periodic pool, shared by both passes.
const signalDial=(()=>{
 const pathset=["M40 498 L454 498 C637 498 720 109 915 109 1086 109 1020 498 1124 498 L1265 498 1238.6 542 L1118 542 C1016 542 1070 171 915 171 764 171 653 542 473 542 L66.4 542 Z","M1295 498 L1335 498 C1394 498 1439 352 1515 352 1603 352 1576 498 1658 498 L1942 498 1915.6 542 L1658 542 C1574 542 1598 399 1515 399 1447 399 1400 542 1335 542 L1268.6 542 Z","M1822 498 L1942 498 1915.6 542 1795.6 542 Z","M40 567 L482 567 C657 567 762 219 915 219 1064 219 1004 567 1112 567 L1223.6 567 1197.2 611 L1108 611 C991 611 1060 281 915 281 786 281 661 611 491 611 L66.4 611 Z","M1253.6 567 L1333 567 C1405 567 1438 431 1515 431 1598 431 1570 567 1656 567 L1942 567 1915.6 611 L1656 611 C1568 611 1594 478 1515 478 1449 478 1409 611 1333 611 L1227.2 611 Z","M1822 567 L1942 567 1915.6 611 1795.6 611 Z","M40 636 L493 636 C675 636 781 329 915 329 1049 329 986 636 1099 636 L1182.2 636 1155.8 680 L1097 680 C964 680 1040 391 915 391 799 391 692 680 503 680 L66.4 680 Z","M1212.2 636 L1333 636 C1407 636 1442 510 1515 510 1593 510 1566 636 1654 636 L1942 636 1915.6 680 L1654 680 C1562 680 1588 557 1515 557 1456 557 1411 680 1333 680 L1185.8 680 Z","M1822 636 L1942 636 1915.6 680 1795.6 680 Z"].map((d,i)=>[new Path2D(d),i%3===2]);
 let seed=0x375a31;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const sparks=Array.from({length:102},(_,i)=>{
  const jet=i<42,phi=jet?PI+.65+(rand()-.5)*.84:TAU*rand();
  return {phase:(i+rand()*.7)/102,cycles:jet?6+Math.floor(rand()*3):4+Math.floor(rand()*3),phi,
    length:jet?74+rand()*102:25+rand()*72,drift:(.3+rand()*.46)*(rand()<.67?1:-1),
    size:.58+rand()**2*1.7,light:rand(),jet,diamond:i%11===2,bright:i%7===1,accent:i%17===4}
 });
 // Distribute initial ages independently of the direction of travel.
 for(const q of sparks)q.phase=fract(q.phase*37+.133);
 const ticks=blank(296,296),bg=ticks.getContext('2d');
 bg.scale(2,2);bg.translate(74,74);
 const wash=bg.createRadialGradient(0,0,5,0,0,71);
 for(const [u,c] of [[0,'#123d4fdf'],[.40,'#0a3342ba'],[.51,'#041e2fa0'],[.62,'#0c445458'],[1,'#10516400']])wash.addColorStop(u,c);
 dot(bg,0,0,71,wash);
 ring(bg,0,0,35.3,'#74e1da68',.8);
 ring(bg,0,0,44.8,'#9ef6eb3d',.85);
 for(let j=0;j<48;j++){
   const major=j%12===0,mid=j%3===0;
   line(bg,0,-48.2,0,major?-56.8:mid?-52.5:-50.7,major?'#e7fff9':mid?'#90e9e6bf':'#78d6da87',major?1.65:1);
   bg.rotate(TAU/48);
 }
 const energyAt=t=>clamp(.64*rxAt(t)+.46*reply(t)+.66*voiceAt(t)+.62*bell(t,6.43,.32)+.5*bell(t,9.84,.3)+.63*bell(t,12.99,.22));
 function render(g,s){
   if(!signalOn)return;
   const {p,a,t,b}=s;
   const split=gate(t,9.18,9.68,10.45,11.02),power=energyAt(t),swell=energyAt(t-.106);
   const cx=1139-5.2*(1-cos(a))-35*split,cy=757-3.4*(1-cos(2*a))-69*split;
   const size=1+.025*sin(4*a)+.063*swell-.125*split;
   g.save();g.translate(cx,cy);g.scale(size,size);
   const lamp=b?'#59dbff':'#8ef4e6',mist=b?'#68ccff':'#6dd3dd',peak='#edfffa';
   const base=b?.85:1;
   // The bloom and marks remain beneath the portrait and notebook.
   shine(g,0,0,89+26*power,.14+.12*power);
   g.drawImage(ticks,-74,-74,148,148);
   g.save();g.globalCompositeOperation='lighter';
   for(const q of sparks){
     const u=fract(q.phase+q.cycles*p+.032*sin(3*a+q.phi)+.021*sin(7*a+q.phase*TAU));
     const density=ss(0,.14,u)*(1-ss(.47,1,u));
     if(density<.006)continue;
     const pulse=energyAt(t-.54*u),spin=q.drift;
     // Tangential release followed by an upward draft in the same direction as the measuring tape.
     const phi=q.phi+spin*(1.5*u-u*u)+.12*sin(2*a+q.phi);
     const radius=41+q.length*(u+.34*u*(1-u))*(1+.32*pulse);
     const x=radius*cos(phi)-u*u*(q.jet?29:13),y=radius*sin(phi)-u*u*(q.jet?28:20);
     const edge=ss(-218,-166,x)*(1-ss(91,143,x))*ss(-218,-175,y)*(1-ss(91,136,y));
     const flicker=.78+.22*cos(a*11+q.phase*62);
     const intensity=base*edge*density*min(1,(.41+.48*q.light+.38*pulse)*flicker)*(q.jet?1:.87);
     if(intensity<.012)continue;
     const col=q.accent?'#fe6959':q.bright?peak:lamp;
     const r=q.size*(.83+.23*pulse+.14*cos(a*8+q.phi*3));
     if(q.bright||q.diamond||r>1.27){
       g.globalAlpha=intensity*.51;
       const h=r*5.5;g.drawImage(A[q.accent?'red':'ice'].img,x-h,y-h,h*2,h*2)
     }
     g.globalAlpha=intensity;
     if(q.diamond&&!b){
       const l=r*2.2;
       g.beginPath();g.moveTo(x,y-l);g.lineTo(x+r*.42,y-r*.44);g.lineTo(x+l,y);g.lineTo(x+r*.42,y+r*.44);g.lineTo(x,y+l);g.lineTo(x-r*.42,y+r*.44);g.lineTo(x-l,y);g.lineTo(x-r*.42,y-r*.44);g.closePath();g.fillStyle=col;g.fill()
     }else if((q.jet&&q.light>.58)||b){
       const length=1.7+r*(1.6+pulse*3.7),theta=phi+spin*(1-u)*.48;
       line(g,x,y,x-length*cos(theta),y-length*sin(theta),col,clamp(r*.82,.86,1.65))
     }else dot(g,x,y,r*.9,col)
   }
   g.restore();
   // A little echo rolls through the calibration ring when the radio changes state.
   for(const [when,span,tint] of [[.51,.87,lamp],[1.94,1.22,peak],[2.56,1.09,lamp],[3.87,.92,lamp],[6.12,1.31,blue],[9.46,.92,lamp],[12.76,1.15,lamp]]){
     const u=(t-when)/span;if(u<=0||u>=1)continue;
     g.save();g.globalAlpha=.72*ss(0,.15,u)*(1-ss(.21,.99,u));
     const r=36+57*(1-(1-u)**2);
     ring(g,0,0,r,tint,1.2-.48*u,PI*.72+u*.33,PI*1.61+u*.33);
     ring(g,0,0,r,tint,.97,-.44,.52);
     g.restore()
   }
   const phi=-.35-2*a+.17*sin(6*a),k=.74+.07*sin(4*a)+.19*power;
   g.save();g.globalAlpha=k;
   for(let j=0;j<3;j++){
    const u=phi+j*TAU/3;
    ring(g,0,0,41.2,j===0?peak:mist,j?1.55:2.3,u,u+(j?1.04:.73)+power*.23);
    const px=41.2*cos(u),py=41.2*sin(u);
    if(j===0){shine(g,px,py,16,.71);dot(g,px,py,2.4,peak)}
   }
   const v=a*3+.91;
   ring(g,0,0,32.3,b?blue:lamp,1,v,v+1.77);
   ring(g,0,0,32.3,scarlet,2.5,v+PI,v+PI+.41+.27*power);
   g.restore();
   // The team's three-line waveform is the source. It stays registered in the dial.
   g.save();
   if(b){g.globalAlpha=.35;line(g,-32,0,32,0,lamp);line(g,0,-32,0,32,lamp);g.globalAlpha=1}
   shine(g,-1,0,32+power*5,.23+power*.25);
   const w=54+1.45*sin(4*a)+2.6*swell;
   g.save();g.scale(w/1982,w/1982);g.translate(-991,-394);
   for(const [path,red] of pathset){g.fillStyle=red?'#ff6459':'#e9fff9';g.fill(path)}
   g.restore();
   const r=47+14*ss(0,1,power),ang=-.67+2*a;
   shine(g,r*cos(ang),r*sin(ang),13,.42);
   dot(g,r*cos(ang),r*sin(ang),1.65,peak);
   g.restore();g.restore()
 }
 // Keep additive passes on a dedicated transparent plane, rather than the character's canvas.
 const plane=blank(880,860),ink=plane.getContext('2d');
 return function signalPass(g,s){
   if(!signalOn)return;
   ink.setTransform(1,0,0,1,0,0);ink.clearRect(0,0,880,860);
   ink.setTransform(2,0,0,2,-1776,-976);
   render(ink,s);
   g.save();g.imageSmoothingQuality='high';g.drawImage(plane,888,488,440,430);g.restore()
 };
})();


function world(g,s){
 g.save();plate(g,'base'+s.X);kit.background(index,g,s.b);tape(g,s);rasterMarks(g,s);signalDial(g,s);
 if(kit.scene(index).prop)consoleDeck(g,s);actor(g,s);credits(g,s);if(kit.scene(index).front)journal(g,s);
 if(s.b)calibration(g,s);kit.effects(index,g,s.p,s.b,s.k);g.restore()
}
function receive(g,s){if(kit.replaced(index))return;
 const {t,tx,rx,amp}=s,[x,y]=kit.coord(index,facePoint(530,292));
 g.save();g.translate(x,y);g.rotate(-.16);
 for(let i=0;i<4;i++){
  const f=fract(s.p*7+.25*i),rad=77+f*138;
  g.globalAlpha=(.065+.82*rx)*sin(PI*f)**2;
  ring(g,0,0,rad,i===2?white:ice,1.35+(1-f)*1.6,2.71,3.76)
 }
 g.restore();
 const u=(t-1.95)/1.95;
 if(u<=0||u>=1)return;
 const [mx,my]=kit.coord(index,facePoint(840,459)),energy=ss(0,.12,u)*(1-ss(.47,.99,u));
 g.save();g.translate(mx,my);g.rotate(-.43);
 for(let i=0;i<3;i++){
  const f=clamp((u-.091*i)*1.43),advance=1-(1-f)**4;
  if(!f||f>=1)continue;
  const r=28+advance*(527-41*i);
  g.globalAlpha=.87*energy*(1-ss(.6,1,f));
  if(i===1)g.setLineDash([6,12]);else g.setLineDash([]);
  ring(g,0,0,r,[ice,white,scarlet][i],1.6+(1-advance)*6,-.59,1.96);
  const h=360-55*i;
  for(let j=0;j<22&&i===0;j++){
   const q=j*.116-.61,L=(j%6?21:117)*(1-f*.52)+3;
   const start=r-10*advance;
   line(g,start*cos(q),start*sin(q),(start+L)*cos(q),(start+L)*sin(q),j%5?ice:paper,j%4?1:3);
  }
 }
 g.restore();
 g.save();g.globalAlpha=energy;
 for(const [yy,w,col] of [[127,251,ice],[135,146,paper],[719,128,sea],[860,188,scarlet],[869,138,ice]]){
   const side=yy>690;box(g,side?W-w*energy:0,yy,w*energy,yy===135?1:3,col)
 }
 g.restore()
}
function strip(g,lo,hi){
 g.beginPath();g.moveTo(lo,-12);g.lineTo(hi,-12);g.lineTo(hi+H+24,H+12);g.lineTo(lo+H+24,H+12);g.closePath()
}
function bevel(g,x,size,c,alpha){
 g.save();g.globalAlpha=alpha;g.fillStyle=c;strip(g,x,x+size);g.fill();g.restore()
}
// Ice blades follow the mirrored direction of Maki's measuring scale.
function scan(g,s,tech){
 const {t}=s;
 const sweep=t>=5.25&&t<8.25,reverse=t>=12&&t<13.95;
 if(!sweep&&!reverse)return;
 const u=sweep?(t-5.25)/3:(t-12)/1.95;
 let lo,hi;
 if(sweep){
  lo=2050-3370*ss(.032,.48,u);hi=2250-3610*ss(.505,.968,u);
 }else{
  const v=ss(.061,.944,u),x=-1950+4550*v,w=510*sin(PI*u)+83;lo=x-w;hi=x+w
 }
 if(hi<-1210||lo>2020)return;
 const a=sin(PI*u);
 g.save();strip(g,lo,hi);g.clip();world(g,tech);
 
 g.save();g.globalAlpha=a*.27;g.fillStyle='#1c94bf';
 for(let j=0;j<15;j++){g.fillRect(0,fract(s.p*3+j/15)*H,W,.85)}g.restore();
 g.restore();
 for(let side=0;side<2;side++){
  const x=side?hi:lo,dir=side?1:-1;
  if(x<-1260||x>2100)continue;
  bevel(g,x-3,6,white,.99);bevel(g,x+dir*7,dir*36*a,side?ice:'#258e9b',.96);
  bevel(g,x+dir*(16+36*a),dir*11,side?scarlet:ice,.98);
  bevel(g,x+dir*(35+36*a),dir*3,paper,.94);
  g.save();g.translate(x+12,0);g.transform(1,0,1,1,0,0);g.globalAlpha=.94;
  for(let i=-6;i<76;i++){const y=15*(i+5*fract(4.2*u));box(g,dir*9,y,dir*(i%5===0?22:9),1.2,carbon)}
  g.restore()
 }
}
function band(g,x,y,w,h,skew){
 g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w+skew,y+h);g.lineTo(x+skew,y+h);g.closePath()
}
function inset(g,s,tech){
 const t=s.t;if(t<9.3||t>10.95)return;
 const z=gate(t,9.3,9.69,10.51,10.95);
 if(z<.003)return;
 const x=-995+953*z,sk=82;
 // The lens and the radio earpiece stay on the same animated pose as the painted figure.
 g.save();band(g,x-90,133,876,314,sk);g.clip();
 plate(g,'baseX');kit.background(index,g,true);plate(g,'plot');actor(g,tech);calibration(g,tech);
 g.restore();
 g.save();g.globalAlpha=z;
 line(g,0,131,x+785,131,ice,5);line(g,0,449,x+867,449,scarlet,3);
 line(g,x+784,132,x+866,448,white,6);line(g,x+800,133,x+882,448,ice,2);g.restore();
 // T06 zoom: three recorded curves, in the same distance domain as the handwriting.
 const right=2020-890*z,y0=749;
 g.save();band(g,right-65,y0,1010,256,79);g.clip();
 box(g,1040,730,930,320,'#071d2c');
 g.translate(right,0);
 for(let j=-4;j<34;j++)line(g,j*32,y0,j*32,1013,'#234252',.8);
 for(let j=0;j<11;j++)line(g,-120,y0+j*24,865,y0+j*24,'#214454',.71);
 label(g,'T06',12,794,36,paper);label(g,'FL  /  WHEEL SPEED',102,790,19,ice);label(g,'01',567,791,17,paper);label(g,'02',654,791,17,ice);label(g,'03',739,791,17,scarlet);
 [paper,ice,scarlet].forEach((c,j)=>{box(g,536+j*86,782,24,2,c);g.strokeStyle=c;g.lineWidth=j===1?3.1:2;g.beginPath();for(let i=0;i<=830;i+=3){const x=104+i*.51;g.lineTo(i,819+(inkVals(cfg.laps[j],x)-110)*1.08)}g.stroke()});
 const offset=120+510*ss(9.42,10.86,t);
 line(g,offset,806,offset,997,white,1.3);
 for(let j=0;j<3;j++){const y=819+(inkVals(cfg.laps[j],104+offset*.51)-110)*1.08;dot(g,offset,y,5,[paper,ice,scarlet][j]);dot(g,offset,y,2,carbon)}
 ring(g,377,935,39,scarlet,1.6,s.a*3,5.79+s.a*3);label(g,'L02',457,966,17,ice);line(g,446,959,415,943,ice);
 g.restore();
 g.save();g.globalAlpha=z;line(g,right-64,y0,W,y0,ice,5);line(g,right+12,y0+255,W,y0+255,white,3);line(g,right-65,y0,right+14,y0+256,paper,5);line(g,right-79,y0,right,y0+256,scarlet,2);g.restore()
}
function drawAt(seconds,wire=false){
 Object.assign(cfg.motion,kit.project.motion);
 [paper,carbon,scarlet,ice]=kit.project.colors;sea=kit.changed?kit.project.colors[4]:'#3dbab9';
 const p=wrapPhase(seconds/15),a=TAU*p,t=p*15,k=computeKineticState(p);
 const burst=max(k.surge,k.splitIntensity),hit=max(burst,k.slashIntensity,k.counterIntensity);
 body.update(p);
 const s={p,a,t,k,hit,burst,tx:taps(t),amp:voiceAt(t),rx:rxAt(t),X:'',b:false},tech={...s,X:'X',b:true,burst:0};
 const z=1+(.61*k.zoomKick+.0045*(1-cos(a*2)))*kit.project.motion.camera;
 const g=ctx;
 g.setTransform(V.width/W,0,0,V.height/H,0,0);g.save();
 g.translate(960-.54*k.shakeX*kit.project.motion.camera,540+.53*k.shakeY*kit.project.motion.camera);g.scale(z,z);g.translate(-960,-540);
 if(wire)world(g,tech);else{world(g,s);if(cfg.motion.surge&&kit.particles)receive(g,s);if(t<10?cfg.motion.sweep:cfg.motion.reverse)scan(g,s,tech);if(cfg.motion.split)inset(g,s,tech)}
 g.restore();g.fillStyle=grain;g.fillRect(0,0,W,H)
}



return {prepare,drawAt,facePoint,cfg,A,get grain(){return grain},get engine(){return rig?.renderer||'poster'}};
})();

const last=(()=>{
const index=1, textures={...common,...pack["cam"+index]};
const cfg={"speed":[388.58,390.84,393.77,390.21,392.38,392.93,389.88,387.37,385.75,385.5,387.37,389.04,386.87,387.81,388.28,389,387.64,386.9,384.78,383.29,384.4,383.59,382.58,382.35,386.67,385.07,382.1,382.92,379.95,382.17,382.75,379.73,381.95,381.88,383.24,380.62,381.82,380.79,381.07,379.41,377.29,379.51,377.73,377.81,380.42,380.22,381.1,379.02,376.95,378.06,376.04,375.89,375.72,376.84,378.58,377.58,378.91,378.3,375.28,377.37,373.65,376.09,372.92,373.09,376.98,375.67,374.34,378.2,373.11,374.41,373.81,372.17,371.49,371.51,369.9,371.88,371.29,369.2,370.03,367.07,368.29,367.17,364.85,364.15,364.99,364.53,365.02,366.2,364.38,361.51,362.92,359.49,361.4,360.05,361.42,360.4,362.11,361.22,363.61,361.25,358.74,358.98,359.82,358.59,358.83,356.07,357.98,360.41,360.31,358.1,359.05,357.33,356.32,357.96,354.28,355.54,357.42,358.15,357.22,355.98,355.79,356.91,355.69,354.37,353.09,355.31,356.01,354.65,355.26,358.8,355.3,355.51,355.91,353.53,352.14,353.99,353.31,355.77,356.51,358.64,358.18,357.36,354.49,357.88,355.17,353.79,354.34,351.39,354.99,354.69,352.66,353.39,352.79,349.61,348.59,348.48,349.44,351.78,350.82,349.35,351.02,350.44,350.07,347.49,347.38,346.77,347.12,344.78,347.3,350.93,347.5,348.23,348.52,349.74,350.72,348.5,348.83,349.69,348.11,348.15,348.85,348.77,352.78,353.12,348.52,350.88,350.89,348.56,354.68,358.18,360.91,364.41,365.5,370.26,373.37,373.34,375.02,380.56,380.65,383.1,390.51,392.23,397.87,400.56,403.37,404.29,407.62,408.54,411.04,414.77,420.72,422.84,426.36,431.24,436.47,436.77,442.18,445.88,447.71,452.89,459.96,461.38,467.32,472.41,474.7,479.68,478.67,483.91,487.98,487.37,491.36,495.82,501.7,500.48,502.84,503.1,500.67,503.78,498.52,498.12,492.52,490.32,488.96,485.97,480.65,482.92,480.09,476.68,476.7,470.37,469.02,474.78,473.23,476.94,480.34,480.33,481.98,481.65,482.33,484.99,482.28,485.2,484.39,486.99,489.19,491.36,491.18,490.21,491.67,488.09,492.6,491.93,492.27,495.68,494.85,497.59,497.96,497.65,499.49,502.81,501.04,501.25,502.44,505.75,506.49,506.35,510.09,508.03,508.74,510.93,512.16,510.09,510.14,514.56,514.61,515.35,517.92,517.11,515.4,518.19,517.3,517.02,516.42,515.93,519.46,520.4,519.2,520.44,519.79,520,518.37,518.41,518.49,518.64,518.99,518.43,521.34,521.47,519.32,520.61,519.02,519.29,518.78,519.31,521.72,522.63,519.88,522.21,521.55,523.24,522.13,522.9,519.77,521.5,520.29,520.1,522.07,520.88,522.76,521.01,523.27,519.66,520.62,519.54,521.18,519.57,518.9,520.93,522.51,520.7,522.38,517.05,515.78,517.94,516.21,513.23,514.26,516.17,513.36,517.12,512.08,514.5,513.83,511.15,508.13,510.06,506.83,507.5,508.66,509.91,508.8,507.57,506.74,506.08,505,503.67,501.16,500.38,503.48,501.33,502.12,503.73,500.1,500.77,497.55,496.34,497.04,495.87,496.27,497.88,496.57,493.75,496.09,491.1,489.67,489.33,489.08,487.59,486.73,486.73,487.12,485.2,485.44,483.5,483.31,480.67,478.41,479.64,476.56,479.39,478.87,477.22,479.43,477.82,472.54,473.68,470.47,469.02,471.47,468.91,470.77,470.13,467.59,469.31,467.54,463.05,461.99,459.5,459.88,458.78,458.22,458.29,460.08,457.88,458.06,455.62,450.59,452.36,449.1,447.27,446.17,446.01,445.11,447.33,445.41,441.55,442.51,439.62,435.39,436.61,434.95,434.35,436.15,434.69,435.3,433.12,430.38,428.13,427.04,423.58,422.79,422.95,423.81,421.26,419.87,419.19,418.47,414.37,415.11,414.94,412.1,410.6,411.8],"brake":[731.59,732.69,732.96,732.24,732.9,732.43,731.11,731.53,732.22,729.9,731.73,732.63,732.88,732.71,733.73,733.73,732.03,732.71,732.65,731.09,731.53,732.6,732.94,731.23,733.32,732.13,732.39,731.93,731.64,731.67,730.32,730.82,730.97,731.62,731.58,733.32,732.5,733.08,730.95,731.74,731.98,730.37,732.23,732.98,733.02,732.84,731.39,733.61,733.03,732.04,731.72,731.98,730.54,731.55,731.92,732.2,732.88,731.33,732.67,732.16,731.08,732.19,731.65,730.2,733.41,732.8,732.17,732.58,731.54,733.24,731.05,730.74,731.15,732.19,732.5,732.63,731.67,732.95,732.49,732.93,732.08,731.88,731.58,730.3,730.71,730.78,732.41,733.99,733.6,733.3,733.34,731.8,732.26,731.37,730.52,732.77,732.23,732.99,733.75,732.41,732.9,731.21,731.61,730.8,731.14,732.38,731.82,733.64,731.3,732.83,733.28,731.95,731.54,732.06,729.92,732.21,732.35,731.46,732.15,731.34,732.83,731.91,730.48,731.65,730.23,730.25,730.81,732.67,731.9,731.13,731.32,732.2,731.55,729.52,731.08,729.63,728.83,730.42,731.82,730.31,731.48,729.87,728.97,729.65,727.97,726.47,724.44,725.01,725.23,724.27,722.94,721.92,720.37,718.81,717.47,717.41,715.22,717.4,710.65,706.37,703.22,697.66,693.17,687.25,681.85,675.08,671.73,665.42,662.11,658.26,653.11,646.56,642.85,636.81,630.62,626.37,620.86,617.19,609.86,606.02,602.98,599.7,594.99,594.85,590.54,588.63,585.43,582.77,579.22,578.2,576.02,575.75,576.45,574.76,575.17,572.97,571.8,570.56,569.82,571.02,573.86,574.64,579.1,579,581.59,581.77,583.74,587.69,591.66,596.57,603.07,610.16,614.28,621.85,626.86,631.8,633.38,635.15,638.18,640.62,639.48,640.07,640.82,642.15,642.35,642.88,641.17,639.3,639.94,639.74,640.43,637.74,636.57,635.68,634.85,632.93,632.36,632.26,630.87,631.6,632.47,635.44,634.07,634.14,635.38,636.4,635.58,637.22,639.2,639.02,640.51,641.67,642.53,642.95,645.43,645.64,648.16,648.95,648.43,649.35,651.42,651.41,654.73,657.29,657.42,661.93,663.69,665.44,665.5,666.26,669.29,669.95,673.75,674.94,678.52,678.52,681.84,682.92,686.15,687.59,688.82,689.63,690.81,692.07,695.04,697.86,698.63,700.33,700.93,700.54,702.71,702.14,702.07,706.06,704.8,707.47,708.45,709.01,710.16,710.14,710.29,712.16,711.35,713,715.06,714.35,717.18,717.4,718.21,717.9,717.34,717.16,717.75,718.84,718.44,721.54,721.11,721.53,722.26,723.87,722.28,723.11,723.29,724.9,726.23,726.45,728.81,729.42,730.44,730.47,730.66,730.2,729.73,730.28,729.51,729.45,730.86,729.53,732.08,732.21,731.32,730.87,730.51,728.81,730.38,729.18,731.41,732.49,732.92,732.76,733.73,732.92,732.05,732.16,731.32,730.85,730.93,732.13,732.23,733.03,734.12,734.51,733.06,732.36,733.42,731.21,730.89,732.02,731.42,734.56,734.16,734.28,733.36,733.4,730.88,732.09,731.65,733.17,732.95,732.42,733.07,734.93,733.08,732.92,732.44,732.76,730.55,731.07,731.51,731.84,733.37,731.9,734.08,733.4,732.39,732.48,731.85,731.3,731.96,732.93,731.89,733.89,732.98,731.86,732.13,732.1,731.13,730.68,731.4,732.72,732.96,732.61,733.56,733.76,733.42,731.82,731.99,732.22,731.7,730.89,732.21,733.03,734.06,732.34,733.47,732.6,732.46,730.97,730.73,730.92,732.38,731.55,732.58,732.15,732.77,732.97,732.89,730.73,731,730.55,731.75,732.64,733.68,732.42,733.33,732.88,732.45,731.96,730.31,732.34,730.7,731.07,733.61,733.15,734.14,731.87,731.98,731.96,730.33,731.74,730.43,732.39,732.7,733.14,732.69,732.6,732.93,732,732.58,731.05,729.83,730.33,731.55],"laps":[[116.96,117.29,117.38,116.43,116.03,116.93,115.49,114.62,114.17,115.46,115.18,115.67,115.12,113.44,114.79,112.72,114.03,115.34,115.42,114.79,113.75,114.82,115.51,114.52,116.97,117.22,116.67,115.15,115.24,116.7,117.06,118.53,118.29,118.27,116.27,116.55,117.76,118.15,119.41,121.2,120.57,121.88,120.78,123.14,123.62,124.98,126.41,126.17,128,127.74,129.83,131.78,134.03,134.42,135.24,135.47,138.36,138.9,140.61,142.33,144.53,145.76,145.56,147.75,147.55,150.12,152.68,154.07,153.6,155.28,156.94,157.63,160.37,162.15,163.21,164.57,165.75,165.54,168.48,168.8,172.07,172.77,173.52,173.44,174.93,177.2,178.39,179.48,180.42,181.2,181.88,183.73,184.72,187.58,188.52,190.68,190.72,191.97,192.81,194.68,195.67,198.05,197.66,199.83,199.97,200.7,202.69,204.12,205.76,206.89,207.76,207.73,209.31,209.98,211.47,211.67,212.21,211.58,213.45,213.11,213.88,214.63,216.7,216.74,216.94,216.18,216.62,217.76,219.29,220.65,221.11,220.99,220.85,221.12,220.77,221.08,220.9,221,220.64,220.41,220.26,219.17,220.54,220.22,220.19,218.36,218.67,218.19,217.76,218.12,219.29,217.7,217.69,217.1,216.25,215.15,216.04,217.16,215.58,214.23,214.24,213.02,211.82,213.03,211.51,211.96,210.62,209.01,209.54,208.59,208.33,208.15,208.44,207.03,206.18,205.31,204.52,204.31,204.55,204.48,202.94,202.44,201.73,201.06,201.84,200.45,199.59,197.94,198.14,197.27,196.46,196.19,196.59,196.97,195.51,194.85,192.64,193.63,192.45,193.82,192.68,190.71,189.69,189.46,189.61,189.19,188.47,188.99,186.62,186.1,185.12,185.05,185.36,184.82,183.85,183.33,182.66,180.87,180.72,181.86,181.44,179.62,179.18,178.38,178.07,177.6,176.9,177.58,175.94,175.73,174.55,174.72,174.12],[117.9,119.16,118.06,119.37,118.93,117.93,118.32,117.63,116.85,118.32,118.85,117.19,118.12,115.92,117.16,117.09,116.73,116.93,118.4,117.44,117.09,118.37,118.21,118.85,119.75,120.06,119.98,119.99,118.43,119.77,119.88,121.41,120.44,122.27,121.18,121.15,121.59,122.27,124.16,125.16,125.83,128.13,128.42,129.93,132.85,134.82,136.44,136.97,139.46,141.41,144.63,146.84,150.28,154,156.75,159.01,161.39,165.5,170.7,175.56,180.13,182.49,186.65,190.87,194.33,201.64,207.29,212.75,213.42,215.69,215.57,216.62,215.52,214.38,211.97,206.55,203.22,198.21,195.55,191.45,187.53,182.84,178.49,178.68,179.54,180.94,181.76,183.42,184.08,185.31,186.61,188.01,190.41,192.37,193.15,195.98,196.15,197.38,197.36,200.63,201.64,204.84,206.17,207.06,207.81,209.09,211.34,213.58,213.17,214.33,213.74,213.82,215.84,215.77,216.95,217.52,219.39,218.72,217.93,219.13,218.9,219.78,221.93,221.46,223.01,221.72,222.37,223.49,224.5,225.74,225.38,226.64,224.63,225.97,223.97,226.01,225.59,225.18,224.73,224.36,223.83,222.88,224.78,224.74,223.98,222.54,222.69,222.55,221.56,222.59,223.05,222.33,222.36,220.58,220.25,221.2,220.57,221.95,221.49,220.35,219.92,219.3,218.81,219.3,218.37,216.91,216.13,215.57,214.76,213.93,213.96,213.98,212.54,210.63,209.69,208.35,209.53,209.3,208.26,206.68,206.24,205.98,204.34,204.76,205.19,203.76,203.42,202.61,200.98,200.98,200.7,200.7,199.88,200.14,198.56,197.84,196.41,196.09,196.5,196.88,195.77,194.67,192.28,193.4,192.1,192.71,192.65,191.91,189.08,188.8,187.79,187.39,187.78,187.74,187.23,185.38,184.91,184.75,183.31,183.08,183.04,182.57,182.35,180.77,179.73,180.3,178.74,179.35,179.08,177.26,176.53,176.86,175.94],[110.01,110.38,111.18,112.24,111.72,110.29,110.04,109.92,109.15,109.74,110.58,110.5,109.83,109.47,110.12,108.74,109.96,110.38,111.34,110.27,109.82,110.71,111.72,111.17,112.98,111.85,112.42,111.56,111.76,111.58,112.88,112.77,114.2,113.93,112.4,112.57,113.08,113.36,115.88,118.99,121.04,122.99,125.72,128.17,132.37,134.26,137.74,139.1,143.63,148.25,153.48,156.65,161.9,167.37,170.37,175.29,178.34,183.25,187.78,193.14,197.57,202.29,207.85,215.58,221.47,228.32,234.35,242.02,247.69,250.52,251.7,253.45,253.05,250.7,249.07,244.83,242.68,239.1,235.3,229.2,224.48,218.93,213.06,208.48,204.92,200.28,197.83,194.6,192.86,194.21,193.72,195.22,196.88,198.63,200.02,201.27,200.19,201.27,202.93,203.21,204.74,206.58,207.15,208.22,208.18,208.77,209.73,211.24,213.63,213.91,214.24,214.29,215.3,217.51,219.01,219.87,220.79,221.01,221.66,221.61,223.76,224.61,226.69,227.48,227.61,228.39,228.45,229.73,230.96,232.44,232.99,233.94,233.69,232.57,232.39,232.92,232.71,232.87,231.37,231.33,230.8,231.64,231.45,230.72,232.02,229.77,230.61,228.69,229.57,229.49,230.65,228.44,228.8,227.78,227.94,227.82,227.93,226.8,228.05,226.83,225.38,226.14,226.03,225.72,226.31,224.79,224.56,224.68,224.18,223.95,223.4,222.86,221.95,220,218.41,218.21,218.2,216.73,217.39,215.91,216.13,212.77,213.56,212.58,211.82,211.97,211.58,210.22,208.59,207.12,206.14,206.72,206.51,204.82,204.61,203.69,202.56,201.68,200.19,201.52,199.12,198.69,197.05,197.08,196.14,196.07,194.47,193.33,192.29,191.05,190.33,189.59,190.4,189.76,188.38,186.77,185.86,184.97,185.28,184.71,184.05,182.62,182.52,180.08,180.29,180.25,179.08,178.94,177.97,177.41,174.44,174.25,173.96]],"motion":{"sweep":true,"surge":true,"split":true,"reverse":true}};
function wrapPhase(p) {
  return ((p % 1) + 1) % 1;
}

function clamp(v, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutExpo(t) {
  t = clamp(t, 0, 1);
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutExpo(t) {
  t = clamp(t, 0, 1);
  if (t === 0 || t === 1) return t;
  return t < 0.5
    ? Math.pow(2, 20 * t - 10) / 2
    : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

function easeInOutQuint(t) {
  t = clamp(t, 0, 1);
  return t < 0.5
    ? 16 * t * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 5) / 2;
}

function easeOutQuart(t) {
  t = clamp(t, 0, 1);
  return 1 - Math.pow(1 - t, 4);
}

function beatPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return Math.sin(easeOutQuart(u) * (Math.PI * 0.5));
  }
  const u = (p - peak) / (t1 - peak);
  return 1 - easeInOutQuint(u);
}

function sharpPulse(p, t0, peak, t1) {
  if (p <= t0 || p >= t1) return 0;
  if (p < peak) {
    const u = (p - t0) / (peak - t0);
    return easeOutExpo(u) * Math.sin(u * Math.PI * 0.5);
  }
  const u = (p - peak) / (t1 - peak);
  return (1 - easeInOutQuint(u)) * Math.cos(u * Math.PI * 0.5);
}

function computeKineticState(pRaw) {
  const p = wrapPhase(pRaw);

  const surge = cfg.motion.surge ? sharpPulse(p, 0.13, 0.172, 0.26) : 0;
  const slashIntensity = cfg.motion.sweep ? beatPulse(p, 0.35, 0.445, 0.55) : 0;
  const splitIntensity = cfg.motion.split ? sharpPulse(p, 0.62, 0.658, 0.73) : 0;
  const counterIntensity = cfg.motion.reverse ? beatPulse(p, 0.80, 0.855, 0.93) : 0;

  let shakeX = 0;
  let shakeY = 0;
  let zoomKick = 0;

  if (surge > 0) {
    const u = (p - 0.13) / (0.26 - 0.13);
    const osc = Math.sin(u * Math.PI * 6);
    const osc2 = Math.cos(u * Math.PI * 9);
    shakeX += surge * (5.5 * osc + 2.5 * osc2);
    shakeY += surge * (-4.0 * osc2 + 2.0 * Math.sin(u * Math.PI * 11));
    zoomKick += surge * 0.016;
  }

  if (slashIntensity > 0) {
    const u = (p - 0.35) / (0.55 - 0.35);

    const whip = Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 8);
    shakeX += slashIntensity * (9.5 * whip + 3.2 * crisp);
    shakeY += slashIntensity * (7.0 * whip - 2.6 * Math.cos(u * Math.PI * 7));
    zoomKick += slashIntensity * 0.028;
  }

  if (splitIntensity > 0) {
    const u = (p - 0.62) / (0.73 - 0.62);

    const snap = Math.sin(u * Math.PI * 5);
    shakeX += splitIntensity * (8.5 * snap);
    shakeY += splitIntensity * (-2.2 * Math.sin(u * Math.PI * 8));
    zoomKick += splitIntensity * 0.014;
  }

  if (counterIntensity > 0) {
    const u = (p - 0.80) / (0.93 - 0.80);

    const whip = -Math.sin(u * Math.PI * 2);
    const crisp = Math.sin(u * Math.PI * 7);
    shakeX += counterIntensity * (7.5 * whip + 2.4 * crisp);
    shakeY += counterIntensity * (5.8 * whip + 2.0 * Math.cos(u * Math.PI * 6));
    zoomKick += counterIntensity * 0.020;
  }

  return {
    surge,
    slashIntensity,
    splitIntensity,
    counterIntensity,
    shakeX,
    shakeY,
    zoomKick,
  };
}


// 00 / After the Joke. Eyelids are drawn in the 1122 × 1402 rest space.
// The iris and glasses belong to the base painting and remain in place.
function paintMakiEyes(g,close){
 if(!(close>0))return;
 const t=Math.min(1,close),mix=(a,b)=>a+(b-a)*t;
 const bx=404,by=233,bw=236,bh=108,z=3;
 const layer=paintMakiEyes.layer||(paintMakiEyes.layer=document.createElement('canvas'));
 if(layer.width!==bw*z){layer.width=bw*z;layer.height=bh*z}
 const dst=g;g=layer.getContext('2d');g.clearRect(0,0,layer.width,layer.height);g.save();
 g.scale(z,z);g.translate(-bx,-by);g.lineCap='round';g.lineJoin='round';
 const gradient=(x,y,a,b,...stops)=>{
   const l=g.createLinearGradient(x,y,a,b);
   for(const [f,c] of stops)l.addColorStop(f,c);
   return l
 };
 const M=(x,y)=>{g.beginPath();g.moveTo(x,y)},L=(x,y)=>g.lineTo(x,y),
   C=(...p)=>g.bezierCurveTo(...p),Q=(...p)=>g.quadraticCurveTo(...p),
   fill=(color,a=1)=>{g.globalAlpha=a;g.fillStyle=color;g.fill()},
   stroke=(color,w,a=1)=>{g.globalAlpha=a;g.lineWidth=w;g.strokeStyle=color;g.stroke()};
 for(const right of [false,true]){
   g.save();
   // Follow the inside of the metal frame. No paint on the bridge or hair.
   if(right){
     M(543,277);C(559,268,584,259.4,598,256.3);Q(611,253.8,616.4,255);
     Q(620,266,614,277);Q(589,296,545,296);Q(540,285,543,277);
   }else{
     M(425,305);C(448,297,468,294,487,296);Q(497,299,496,312);
     Q(484,325,436,331);Q(426,320,425,305);
   }
   g.clip();
   const sign=right?1:-1;
   const x0=right?606:437,y0=right?mix(262.4,266.5):mix(310.7,312.3),
         x1=right?548.1:492,y1=right?289.6:306.4;
   const closed=right?[596.8,278.1,576.3,281.5]:[452,320,472.8,313.9];
   const ctrl=(...p)=>p.map((x,i)=>mix(x,closed[i]));
   const upper=right?ctrl(590,261,560.8,271.6):ctrl(445,304.1,476,299),
         lower=right?ctrl(600,281.5,581,281.3):ctrl(451.6,327.3,469.6,312.9);
   const arc=(p,off=0)=>{M(x0,y0+off);C(p[0],p[1]+off,p[2],p[3]+off,x1,y1+off)};
   const sample=(p,u)=>{
      const a=1-u,b=3*a*a*u,c=3*a*u*u;
      return [a*a*a*x0+p[0]*b+p[2]*c+u*u*u*x1,a*a*a*y0+p[1]*b+p[3]*c+u*u*u*y1]
   };
   // The lower lid rises slightly in sympathy. Keep a very fine waterline.
   arc(lower,-.1);
   if(right){L(539,287);L(539,301);L(624,299);L(624,250)}
   else{L(502,304);L(506,336);L(422,336);L(422,303)}
   fill(right?gradient(551,290,610,270,[0,'#f5bba3'],[.59,'#f2b59e'],[1,'#edb19b']):gradient(428,315,482,310,[0,'#8b5143'],[.23,'#d1957e'],[.48,'#ecae97'],[.86,'#f7bda7'],[1,'#f8bea7']));
   arc(lower,.6);stroke('#a35944',1.75,.24);
   arc(lower,.05);stroke('#733328',.83,.58-.42*t);
   for(const u of [.055,.114,.17,.245,.36,.415,.51]){
     const [x,y]=sample(lower,u),l=(1-.97*u)*(1-.52*t)*(u===.245?6.3:4.6);
     M(x-.77,y-.45);Q(x+sign*l*.44,y+.75,x+sign*l*.76,y+l*.76);Q(x+.52*sign*l,y+.53,x+.8,y-.6);fill('#3d1b17',.85-.49*t)
   }
   // Lid shading follows each eye's local slope, with a darker orbital crease.
   arc(upper,.32);
   if(right){L(538,294);L(532,240);L(624,242);L(623,255)}
   else{L(503,309);L(505,287);L(420,291);L(421,308)}
   fill(right?gradient(580,261,587.2,279.5,[0,'#895040'],[.2,'#bd775e'],[.49,'#df9a7f'],[.81,'#f3b69d'],[1,'#e9a688']):gradient(461,295,464.6,316,[0,'#8c5044'],[.17,'#b97460'],[.5,'#e59e82'],[.8,'#efae93'],[1,'#e99e82']));
   g.save();g.clip();
   g.fillStyle=right?gradient(546,286,610,262,[0,'#f7bba6'],[.27,'#f7bba600'],[.75,'#dfa28600'],[1,'#a4624da6']):
     gradient(425,313,494,302,[0,'#512a23'],[.19,'#763b2bd4'],[.57,'#e5a48b00'],[.78,'#f5b29f00'],[1,'#f7bfa7']);
   g.fillRect(420,243,210,90);
   arc(upper,-1.1);stroke('#622f23',5,.16);arc(upper,-.8);stroke('#6d3028',2,.25);
   if(right){M(547,285.9);C(559.4,mix(266.6,276.1),587,mix(256,266.8),605,257.6)}
   else{M(434,305);C(443,mix(296,304),474,mix(292,297),491,302)}
   stroke('#803d30',1.8,.19);stroke('#713b2c',.85,.75);
   if(right){M(555,282);C(567,mix(269,275),591,mix(260,267),600,262)}
   else{M(446,306);C(452,mix(301,305),472,mix(295,300),486,303)}
   stroke('#ffe1c7',1.2,t*.38);g.restore();
   // A continuous tapered lash strip, with individual lashes rolling down.
   const w=mix(5.6,2.68),ink=right?
     gradient(548,288,604,263,[0,'#692f24'],[.25,'#251515'],[.68,'#0b090a'],[1,'#201010']):
     gradient(438,310,492,306,[0,'#1c0f0f'],[.38,'#090809'],[.79,'#211210'],[1,'#6f3729']);
   arc(upper,.22);stroke('#411d1b',1.5,.48);
   arc(upper,.35);C(upper[2]+sign,upper[3]-w*.70,upper[0]-sign,upper[1]-w*1.45,x0,y0-.68*w);
   C(x0+sign*2,y0-w*.8-t*(right?2.2:.8),x0+sign*6,y0-.64*w-t*1.1,x0+sign*10,y0+mix(-5,.2));
   Q(x0+sign*4,y0-(right?3*t:1.1*t),x0,y0+.35);fill(ink);stroke('#170e0e',.32,.83);
   let j=0;
   for(const u of [.007,.058,.102,.155,.244,.29,.345,.427]){
     const [x,y]=sample(upper,u),l=(1-u*1.32)*[8.8,11.4,7.1,9.7,8.2,10.2,7,5.2][j++];
     M(x-sign*1.46,y-.53*w);Q(x+sign*l*.36,y-.42*w+t*.59,x+sign*l*.84,y+l*mix(-.82,.58));
     Q(x+sign*l*.35,y-.55+t*1.8,x-sign*.34,y+.12);fill('#180e0e',.92)
   }
   g.restore();
 }
 g.restore();
 const mask=paintMakiEyes.mask||(paintMakiEyes.mask=document.createElement('canvas'));
 if(mask.width!==bw*z){
   mask.width=bw*z;mask.height=bh*z;const m=mask.getContext('2d');
   m.filter='blur(4px)';m.fillStyle='black';
   for(const [x,y,a,b,r] of [[460.6,308.9,35.6,14.6,-.155],[581.5,272.6,39,14.8,-.4]]){
     m.beginPath();m.ellipse((x-bx)*z,(y-by)*z,a*z,b*z,r,0,2*Math.PI);m.fill()
   }
 }
 g.save();g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.restore();
 const onset=Math.min(1,t*5.8);
 dst.save();dst.imageSmoothingQuality='high';dst.globalAlpha*=onset*onset*(3-2*onset);
 dst.drawImage(layer,bx,by,bw,bh);dst.restore()
}

// 00 / After the Joke. UV islands follow the original silver-edged flyaways.
// The loops that cross in the painting carry a shared anchor at their intersection.
function makeMakiHair(){
 const {sin,cos,max,min,floor,PI,exp}=Math,TAU=2*PI;
 const clip=x=>min(1,max(0,x)),s=(a,b,x)=>{let t=clip((x-a)/(b-a));return t*t*(3-2*t)};
 const panels=[
  ['body',0,0,1122,1402,0,0],
  ['crown',276,108,74,120,1130,8],
  ['ribbon',182,196,122,174,1212,8],
  ['whorl',198,193,98,82,1342,8],
  ['halo',239,244,57,104,1448,8],
  ['spray',151,348,82,86,1513,8],
  ['silk',153,311,128,162,1603,8],
  ['curl',208,375,72,140,1739,8],
  ['switch',217,390,84,161,1819,8],
  ['temple',674,128,54,93,1130,196],
  ['ear',701,206,76,169,1192,196],
  ['edge',724,297,53,110,1276,196],
  ['nape',727,399,69,114,1337,196]
 ];
 const curves=[
  [[110,348],[153,315],[188,299],[213,291],[229,283],[248,271],[261,267],[280,258],[296,245],[329,237],[341,233],[352,230]],
  [[208,281],[220,274],[230,265],[244,249],[251,238],[254,237],[257,249],[262,249]],
  [[261,274],[293,263],[317,260],[332,261]],
  [[326,264],[338,254],[349,239],[362,228],[371,215],[386,196],[400,181],[412,177],[428,176]],
  [[327,262],[338,257],[348,242],[365,251],[394,237],[413,228],[459,214]],
  [[384,256],[403,251],[429,242],[451,241],[470,237],[482,235],[494,234],[505,233]],
  [[138,685],[159,694],[181,702],[202,710],[210,715],[231,717],[260,725],[276,734],[294,739],[314,745],[325,746],[332,738],[360,741],[382,742],[397,751]],
  [[312,744],[331,750],[353,752],[363,750],[388,765]],
  [[413,750],[425,746],[446,753],[460,755],[488,757],[502,768]]
 ];
 function edge(y,v){
   let j=1;while(j<v.length-1&&v[j][0]<y)j++;
   const [x0,a]=v[j-1],[x1,b]=v[j];return a+(y-x0)*(b-a)/(x1-x0);
 }
 function separate(image){
  const atlas=document.createElement('canvas');atlas.width=atlas.height=4096;
  const ctx=atlas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0,2244,2804);
  const im=ctx.getImageData(0,0,4096,1110),a=new Uint32Array(im.data.buffer),owner=new Uint8Array(2244*1110);
  const offsets=panels.map(([,x,y,,,u,v])=>2*(u-x+4096*(v-y)));
  for(let y=117;y<545;y+=.5){
    const [outer,cross,fine,spray,stream,curl,right,fork,neck]=curves.map(k=>edge(y,k));
    for(let x=153;x<797;x+=.5){
     if(x===342)x=675;
     const i=2*(4096*y+x);if(!(a[i]>>>24))continue;
     let n=0;
     if(x<342){
       if(y<206&&x>=276&&x<outer)n=1;
       else if(y>=197&&y<263&&x<outer&&((x<cross&&y<254)||(x>=cross&&y>=254)))n=3;
       else if(y>=206&&y<358&&x<outer)n=2;
       else if(y>=263&&y<332&&x>=outer&&x<fine)n=4;
       else if(y>=329&&y<465&&x<stream)n=y>=359&&y<423&&x<spray?5:6;
       else if(y>=388&&y<506&&(x<curl||(x>246&&x<267&&y>491)))n=7;
       else if(y>=405&&x<(y<480?269:268))n=8;
     }else if(y>=141&&y<203&&x>right)n=9;
     else if(y>=221&&y<391&&x>right)n=y>=318&&x<=fork?11:10;
     else if(y>=419&&y<502&&x>neck)n=12;
     if(!n)continue;
     const [,X,Y,w,h]=panels[n];
     if(x<X+3||x>=X+w-3||y<Y+3||y>=Y+h-3)continue;
     a[i+offsets[n]]=a[i];owner[2*(2244*y+x)]=n;
    }
  }
  // At opaque joins keep a one-pixel underlap behind the front island to eliminate
  // the thin translucent cut that bilinear filtering would otherwise introduce.
  for(let y=117;y<545;y+=.5)for(let x=150;x<797;x+=.5){
   if(x===342)x=675;
   const j=2*(y*2244+x),n=owner[j];if(!n)continue;
   const i=2*(y*4096+x);let cover=false;
   if((a[i]>>>24)>180){
    for(const d of [-1,1,2244,-2244]){
     const m=owner[j+d];
     if(m>=n)continue;
     const k=i+(d===2244?4096:d===-2244?-4096:d);
     if((a[k+offsets[m]]>>>24)<170)continue;
     if(!m)cover=true;
     else a[i+offsets[m]]=a[i];
    }
   }
   if(!cover)a[i]=0;
  }
  ctx.putImageData(im,0,0);
  return atlas;
 }
 // A damped, coupled chain of ten angular springs per lock. Integrate past a warm-up
 // into a periodic table so scrubbing, normal playback and the ink pass agree.
 const N=1350,S=10,L=4*(S+1),dt=15/N,rods={};
 const gust=a=>.65*exp(8*(cos(a-.46)-1))+.83*exp(10*(cos(a-1.75)-1))+
    .57*exp(16*(cos(a-2.81)-1))+.78*exp(8*(cos(a-4.15)-1))+.74*exp(13*(cos(a-5.37)-1))-.25;
 for(const [key,phase,delay,omega,gain,ratio] of [
  ['bulk',.2,.09,16,5,.53],['crown',1.87,0,22,6,.58],['cross',.07,.02,19,7.5,.91],
  ['whorl',1.43,.10,24,12,.93],['ribbon',3.3,.18,20,15.5,.69],['halo',4,.04,25,8,.6],
  ['spray',4.45,.08,27,16,.99],['silk',2.17,.15,19,18,.86],['curl',5.65,.17,23,15,.6],
  ['switch',.89,.24,20,16.8,.76],['temple',5,.39,22,3.5,.32],['ear',3.15,.51,21,5.9,.45],
  ['edge',5.8,.53,18,5.8,.35],['nape',1.5,.55,16,6.3,.37]
 ]){
   const vec=()=>new Float64Array(S+1),q=vec(),v=vec(),b=vec(),u=vec();
   const table=new Float32Array((N+1)*L),pose=new Float32Array(L);
   rods[key]={table,pose};
   for(let f=-350;f<N;f++){
    let x=0,z=0;
    for(let j=1;j<=S;j++){
     const t=j/S,a=(dt*f-delay-.20*t)*TAU/15,w=omega*(1.17-.25*t);
     const breeze=gust(a),eddy=.43*sin(5*a+.54*phase-1.3*t)+.27*sin(9*a+.71*phase-2.68*t)+.21*sin(14*a+phase-3.6*t)+.14*sin(22*a+phase*1.83-4*t);
     const bend=1.81*breeze+(.62+.61*t)*eddy,twist=.68*sin(6*a+phase*.8-1.8*t)+.46*sin(11*a+phase-2.72*t)+.57*breeze;
     v[j]+=dt*w*((.58*q[j-1]+.42*bend-q[j])*w-1.37*v[j]);q[j]+=v[j]*dt;
     u[j]+=dt*w*((.62*b[j-1]+.38*twist-b[j])*w-1.51*u[j]);b[j]+=u[j]*dt;
     x+=q[j]/S;z+=b[j]/S;
     if(f<0)continue;
     const i=f*L+4*j,ripple=.09*s(.1,.91,t)*sin(15*a+phase-5.5*t);
     table[i]=-gain*(.84*x+.32*z+ripple*.52);
     table[i+1]=-gain*ratio*(.86*x-.27*z+ripple);
     table[i+2]=gain*(.92*z+.17*x+ripple);
     table[i+3]=.032*z;
    }
   }
   table.copyWithin(N*L,0,L);
 }
 function advance(p){
   const t=(p-floor(p))*N,i=floor(t)*L,r=t%1;
   for(const {pose,table} of Object.values(rods))for(let j=0;j<L;j++)pose[j]=table[i+j]*(1-r)+table[i+j+L]*r;
 }
 function bind(x,y,key){
   if((key!=='body'&&!rods[key])||y<98||y>562||x<135||x>803||(x>398&&x<661))return null;
   const parts=[];
   function add(name,at,w){
    if(at<=0||w<.00001)return;
    const t=clip(at)*S,i=min(floor(t),S-1),r=t-i;
    parts.push([rods[name].pose,i*4,w*(1-r),w*r]);
   }
   if(x<410){
    const shelter=s(207,359,y)*s(399,252,x)*s(539,477,y+.55*max(0,x-260))*s(395,330,x+max(0,y-365)*.82);
    add('bulk',(y-105)/341,shelter*.83);
    add('cross',(306-x)/65,s(300,246,x)*s(154,235,y)*s(336,272,y));
    if(key==='crown')add(key,(y-110)/57,s(145,172,y)*s(204,178,y));
    if(key==='ribbon')add(key,(y-233)/128,s(260,337,y)*s(249,212,x));
    if(key==='whorl')add(key,(259-y)/66,s(247,193,y)*s(242,217,x));
    if(key==='halo')add(key,(y-262)/65,s(270,315,y)*s(274,254,x));
    if(key==='silk'||key==='spray'){
     add('silk',(y-311)/141,s(260,189,x)*s(336,398,y));
     if(key==='spray')add('spray',(215-x)/49,s(212,168,x)*.58);
    }
    if(key==='switch'||key==='curl'){
      const free=s(267,217,x)*s(409,470,y);
      add('curl',(y-376)/118,free*.67);
      if(key==='curl')add(key,(y-392)/51,s(250,222,x)*s(403,444,y)*s(484,450,y)*.61);
      add('switch',(y-428)/121,s(433,527,y)*s(274,239,x)*1.10);
    }
   }else{
    add('bulk',(y-149)/282,.45*s(685,767,x)*s(190,290,y)*s(496,433,y));
    if(key==='temple')add(key,(y-138)/42,s(150,177,y)*s(203,184,y));
    if(key==='ear'||key==='edge'){
     add('ear',(y-217)/102,s(213,282,y)*s(381,337,y)*s(723+12*s(251,290,y),762,x)*(key==='edge'?s(332,356,y):1));
     add('edge',(y-305)/62,s(335,368,y)*s(386,364,y)*s(736,750,x)*.53);
    }
    if(key==='nape')add(key,(y-403)/57,s(423,458,y)*s(499,467,y)*s(747+11*s(451,476,y),780,x));
   }
   return parts.length?parts:null;
 }
 function offset(parts,d){
   let x=0,y=0,z=0,l=0;
   for(const part of parts){
    const p=part[0],j=part[1],a=part[2],b=part[3];
    x+=p[j]*a+p[j+4]*b;y+=p[j+1]*a+p[j+5]*b;
    z+=p[j+2]*a+p[j+6]*b;l+=p[j+3]*a+p[j+7]*b;
   }
   d[0]=x;d[1]=y;d[2]=z;d[3]=l;
 }
 return {panels,separate,advance,bind,offset};
}

// Draw the wrist in front of the shoulder. Its texture and the cup share a single rigid grip.
const looseLayers=[
 ['cup',222,388,294,475,14,1420],
 ['pass',468,886,176,181,365,1420]
];
function jointPlates(im,hair,tech){
 const c=hair.separate(im),g=c.getContext('2d');g.scale(2,2);
 const hand=new Path2D('M367 448L367 425C369 397 481 397 496 423L496 449L491 500Q511 503 490 531L485 534L477 618C473 635 404 635 386 625Q373 647 355 663C338 693 328 755 340 833L246 833C267 753 274 716 279 680Q289 660 291 639L293 553Q287 533 298 520L337 460Q342 457 367 450Z');
 const tag=new Path2D('M560 904L566 904L566 918Q572 921 569 934L568 945L605 948Q614 949 611 961L603 1034Q602 1042 593 1041L501 1033Q494 1032 496 1021L504 951Q504 941 513 941L549 944L551 933Q550 921 557 919Z');
 const draw=(path,color,w=0)=>{if(w){g.strokeStyle=color;g.lineWidth=w;g.stroke(path)}else{g.fillStyle=color;g.fill(path)}};
 const shape=(str,color,w=0)=>draw(new Path2D(str),color,w);
 for(let k=0;k<looseLayers.length;k++){
   const [,x,y,w,h,u,v]=looseLayers[k],path=k?tag:hand;
   g.save();g.translate(u-x,v-y);g.clip(path);g.drawImage(im,0,0,1122,1402);g.restore();
   g.save();
   if(!k){
     g.beginPath();g.rect(232,380,300,408);g.clip();
     g.globalCompositeOperation='source-atop';
     const cover=g.createLinearGradient(300,435,340,737);
     cover.addColorStop(0,tech?'#09283e77':'#211a1d48');cover.addColorStop(.52,tech?'#092131':'#141820');cover.addColorStop(1,tech?'#0b243500':'#24262e00');
     draw(path,cover,5.8);
     g.globalCompositeOperation='source-over'
   }
   g.clip(path);
   if(k===0){
    const shade=g.createLinearGradient(311,479,421,628);
    shade.addColorStop(0,tech?'#082533':'#201a1b');shade.addColorStop(.33,tech?'#0a2238':'#16191f');shade.addColorStop(1,tech?'#0a192b':'#10151d');
    g.fillStyle=shade;g.fillRect(253,388,260,448);
    shape('M350 397L441 396L346 557L284 576L286 482Z',tech?'#10283f':'#2a2023');
    shape('M321 480L298 536Q290 559 321 581M357 434Q334 518 323 530M398 404L381 450',tech?'#419bb7':'#63484a',1.6);
    shape('M488 445Q486 527 470 600L503 548Z',tech?'#183a4c':'#333842');
    shape('M262 592L291 552Q336 638 290 825L245 845Z',tech?'#0c2a42':'#2a2d34');
    shape('M284 565Q302 551 314 549L300 561L291 593Z',tech?'#193f55':'#554440');
    shape('M284 564Q301 550 314 549',tech?'#6cdded':'#dbc4b4',2.6);
    shape('M367 639Q434 629 462 626Q417 649 367 639Z',tech?'#0b293c':'#1e232b');
   }else{
    g.fillStyle=tech?'#0b2131':'#181d25';g.fillRect(483,889,150,168);
    shape('M479 1030L610 972L630 1024L485 1065Z',tech?'#0e2b3f':'#232934');
    shape('M480 976L525 938L592 928L483 997Z',tech?'#10344b':'#242933');
   }
   g.restore();
 }
 return c;
}

const TAU=2*Math.PI,PI=Math.PI,{sin,cos,abs,exp,max,min,sqrt}=Math,fract=x=>x-Math.floor(x);
const ss=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const gate=(t,a,b,c,d)=>ss(a,b,t)*(1-ss(c,d,t));
const bell=(t,c,s)=>Math.exp(-(((t-c)/s)**2));
const reply=t=>gate(t,1.82,2.025,3.88,4.14);
const voiceAt=t=>min(1,.83*bell(t,2.14,.095)+.58*bell(t,2.39,.075)+bell(t,2.67,.148)+.82*bell(t,3.16,.095)+.65*bell(t,3.44,.109));
const rxAt=t=>.80*bell(t,.49,.11)+.65*bell(t,.61,.06)+.94*bell(t,1.13,.13)+.42*bell(t,1.3,.07);
const taps=t=>reply(t)+.044*gate(t,2.01,2.05,2.06,2.15);

// A soft laugh, then a small acknowledgement with the cup before she turns back to the timesheet.
function performanceRig(hair){
 const lids=[[1.455,.095,.11,.198],[4.676,.072,.049,.144],[8.565,.084,.063,.153],[11.49,.103,.079,.177],[14.28,.071,.04,.139]];
 const lung=p=>{const a=TAU*p,v=4*a+.25*sin(a)+.21*sin(2*a);return .5*(1-cos(v+.26*(1-cos(v))))*(.94+.06*cos(a))};
 const squ=x=>x*x;
 const dlt=new Float64Array(4),probe=new Float64Array(4),hook=new Float64Array(4);
 let phase=-100,breath=0,blink=0,toast=0,nod=0,look=0,turn=0,smile=0,sway=0,tilt=0,lift=0,wind=0,sleeve=0,left=0,pitch=0,lean=0;
 // Integrate a small pendant on a damped strap. The table stores its response to the shoulder, including phase lag.
 const N=1800,pend=new Float64Array(N+1);
 function gesture(t){return gate(t,1.35,2.545,3.18,4.91)+.27*gate(t,7.17,8.34,8.75,9.99)+.38*gate(t,11.13,11.95,12.47,13.81)}
 function drift(p){let a=p*TAU;return 2.8*sin(a)+1.75*sin(3*a)-3.4*gesture(15*fract(p))+.86*sin(5*a)}
 let omega=0,rot=0;
 for(let i=-700;i<N;i++){
  const p=i/N,dt=15/N;
  const acc=(drift(p+1/N)+drift(p-1/N)-2*drift(p))/(dt*dt);
  omega+=dt*(-66*rot-4.95*omega-acc/46+.64*sin(TAU*6*p));rot+=dt*omega;
  if(i>=0)pend[i]=rot
 }
 pend[N]=pend[0];
 function update(p){
   if(p===phase)return;
   phase=p;const a=p*TAU,t=p*15;
   breath=lung(p);lift=lung(p-.013)-lung(-.013);
   nod=gate(t,.83,1.52,1.595,2.37)+.54*gate(t,3.69,4.17,4.32,5.24)+.62*gate(t,8.07,8.62,8.84,9.75)+.46*gate(t,11.05,11.57,11.82,12.65);
   smile=gate(t,.15,1.41,2.62,4.69)+.48*gate(t,7.37,8.43,8.82,9.93)+.25*gate(t,12.47,13.4,13.84,14.8);
   blink=0;
   for(const [v,d,h,u] of lids)if(t>v-d&&t<v+h+u){blink=gate(t,v-d,v,v+h,v+h+u);break}
   const laugh=gate(t,.61,1.28,1.93,2.53);blink=max(blink,.17*laugh);
   toast=gesture(t);
   look=gate(t,7.74,8.62,9.14,10.28)+.55*gate(t,10.98,11.63,12.06,13.22);
   sway=drift(p);turn=.7*sin(2*a)+.3*sin(3*a)+toast-1.32*look;
   tilt=.006*sin(a)+.006*sin(3*a)+.018*smile-.019*look-.008*nod;
   lean=.027*toast+.007*sin(a)+.004*sin(5*a)-.009*look;
   left=sin(3*a)*.62+.38*sin(7*a);wind=.47*sin(4*a)+.36*sin(7*a)+.17*sin(11*a);
   sleeve=.44*sin(4*a)+.38*sin(6*a)+.18*sin(9*a);
   let j=p*N,i=Math.floor(j);pitch=lerp(pend[i],pend[i+1],j-i)-pend[0]-.016*sway;
   hair.advance(p);
   project(pivot,hook,0)
 }
 function bind(x,y,key){
   const rs=ss(768,900,x)*ss(465,753,y);
   const lc=ss(399,253,x)*ss(545,825,y),ar=lc*ss(740,900,y);
   const head=ss(565,425,y)*ss(813,686,x)*ss(637,540,y);
   const trunk=ss(1103,611,y)*(1-head)*(1-rs*.24)*(1-ar);
   const front=ss(1097,757,y)*ss(428,539,x)*ss(920,664,x);
   const volume=84+head*(52+105*sqrt(max(0,1-squ((x-516)/221)-squ((y-303)/265))))+115*front+26*lc;
   const smileZone=ss(62,29,abs(x-554))*ss(35,11,abs(y-386+.255*(x-553)));
   const tail=ss(885,1018,y)*ss(1078,1035,y)*(ss(472,323,x)+ss(684,779,x)*ss(827,775,x));
   const cuff=ss(689,824,y)*ss(910,827,y)*(ss(333,226,x)+ss(837,950,x));
   return {x,y,key,lc,ar,rs,head,trunk,front,smileZone,volume,cuff,tail,drag:key==='cup'||key==='pass'?null:hair.bind(x,y,key)}
 }
 const pivot=bind(563,904,'body');
 function project(v,d,i){
   const {x,y,key,rs,lc,ar,head,trunk,front,volume,smileZone,cuff,tail}=v;
   if(key==='pass'){
     const u=x-563,r=y-904;
     d[i]=hook[0]+u*cos(pitch)-r*sin(pitch);
     d[i+1]=hook[1]+u*sin(pitch)+r*cos(pitch);
     d[i+2]=hook[2]+11+r*.13*sin(pitch);d[i+3]=1+.12*pitch;return
   }
   const pinned=ss(1226,866,y);
   const hx=4.35*turn+1.55*sway-(y-445)*tilt+.013*turn*(volume-158);
   const hy=-6.4*lift+7.6*nod-2.3*toast+.87*blink+(x-522)*tilt+.017*nod*(volume-187);
   let dx=head*hx+(1-head)*pinned*(sway+trunk*(x-567)*.011*breath);
   let dy=head*hy-9.45*trunk*breath-1.57*front*(1-head)*breath;
   let dz=head*(2.5*lift+1.96*nod)+(1-head)*(8*front+3.6*trunk)*breath;
   dx+=ar*(-3.1*toast+1.5*wind)+(rs*2.45*left+lc*1.2*sleeve)*pinned;
   dy+=ar*(-2.6*toast-1.35*breath)+rs*pinned*(1.7*left+.72*sleeve);
   dx+=(cuff*2.27+tail*3.9)*wind;dy+=cuff*(1.46*sleeve-.75*breath)+tail*(1.87*sleeve-1.14*breath);
   const mouthX=clamp((x-554)/34,-1,1);
   dx+=smileZone*mouthX*3.1*smile;dy-=smileZone*(squ(mouthX)*2.57+.8)*smile;
   let light=1+.009*trunk*breath+.015*cuff*wind;
   if(v.drag){
     dlt.fill(0);hair.offset(v.drag,dlt);dx+=dlt[0];dy+=dlt[1];dz+=dlt[2];light+=dlt[3]||0
   }
   const k=1+dz/(3510-volume-dz);
   let u=560+(x+dx-560)*k,r=565+(y+dy-565)*k;
   if(key==='cup'){
    const q=ss(781,643,y),w=x-347,h=y-657;
    // Locked fingers and cup, with the flexion falling off along the forearm.
    const gx=347+5.7*toast+1.65*left+.97*sway+w*cos(lean)-h*sin(lean);
    const gy=657-16.75*toast-5.91*lift+1.84*left+2.23*look+w*sin(lean)+h*cos(lean);
    u=lerp(u,gx,q);r=lerp(r,gy,q);dz=lerp(dz,80+19*toast,q);light=lerp(light,1+.021*toast,q)
   }
   d[i]=u;d[i+1]=r;d[i+2]=volume+dz;d[i+3]=light
 }
 function point(x,y,key='body'){project(bind(x,y,key),probe,0);return [probe[0],probe[1]]}
 return {bind,project,update,point,get phase(){return phase},get blink(){return blink},get breath(){return breath},get toast(){return toast},get pitch(){return pitch}}
}

// Orthographic 3D skinned surfaces. All vertices are evaluated in the same rest coordinates as the two painted passes.
function liveSurface(motion,hair){
 const AW=2048,AH=2048,panels=[...hair.panels,...looseLayers];
 const w=1122,h=1402,pad=40,ow=w+pad*2,oh=h+pad*2;
 const bx=404,by=233,bw=236,bh=108;
 // A 4 x 9 expression atlas is compiled before the performance. No GPU upload during blinks.
 const lids=blank(bw*8,bh*18),lg=lids.getContext('2d');
 for(let n=1;n<36;n++){
   lg.setTransform(2,0,0,2,2*(bw*(n%4)-bx),2*(bh*Math.floor(n/4)-by));
   paintMakiEyes(lg,n/35);
 }
 let lidFrame=0;
 // Compact the transparent space away before binding. Colour and line plates use identical topology.
 const colorMap=jointPlates(A.portrait.img,hair,false),lineMap=jointPlates(A.blueprint.img,hair,true);
 const bindings=[],tex=[],tri=[],rest=[],slices=[];
 const occupancy=[colorMap,lineMap].map(c=>{const b=blank(AW,AH).getContext('2d',{willReadFrequently:true});b.drawImage(c,0,0,AW,AH);return b.getImageData(0,0,AW,AH).data});
 function has(x,y,r,t){
   for(let j=y;j<t;j++)for(let i=(j*AW+x)*4+3,e=(j*AW+r)*4+3;i<e;i+=4)if(occupancy[0][i]|occupancy[1][i])return true;
   return false;
 }
 for(const [name,x,y,mw,mh,tx,ty] of panels){
  const step=name==='body'?0:8;
  const axis=(a,n,fn)=>{let t=[];for(let u=a;u<a+n;u+=fn(u))t.push(u);t.push(a+n);return t};
  const xx=axis(x,mw,x=>step||(x<245?11:x<664?8:x<923?11:14)),yy=axis(y,mh,y=>step||(y<350?10:y<445?5:y<900?12:14));
  const cols=xx.length,index=[],start=tri.length;
  function id(i,j){
    let k=i+j*cols;
    if(index[k]===undefined){
      const X=xx[i],Y=yy[j];index[k]=bindings.length;
      bindings.push(motion.bind(X,Y,name));tex.push(X-x+tx,Y-y+ty);rest.push(X,Y)
    }
    return index[k];
  }
  for(let j=0;j<yy.length-1;j++)for(let i=0;i<cols-1;i++){
    if(!has(Math.max(0,xx[i]-x+tx-1),Math.max(0,yy[j]-y+ty-1),xx[i+1]-x+tx+1,yy[j+1]-y+ty+1))continue;
    const a=id(i,j),b=id(i+1,j),c=id(i,j+1),d=id(i+1,j+1);
    if((i+j)%2===0)tri.push(a,b,c,c,b,d);else tri.push(a,b,d,a,d,c)
  }
  slices.push({name,start,end:tri.length});
 }
 occupancy.length=0;
 const uv=new Float32Array(tex),indices=new Uint16Array(tri),xyz=new Float32Array(4*bindings.length);
 let sampled=-1;
 function sample(p){
  if(p===sampled)return;sampled=p;
  motion.update(p);
  for(let i=0;i<bindings.length;i++)motion.project(bindings[i],xyz,i*4);
  lidFrame=Math.round(35*motion.blink)
 }
 function gpu(){
  const canvas=blank(ow*2,oh*2);
  const gl=(!new URLSearchParams(location.search).has('cpu'))&&canvas.getContext('webgl2',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,preserveDrawingBuffer:false,powerPreference:'low-power'});
  if(!gl)return;
  const shader=(what,source)=>{
    const s=gl.createShader(what);gl.shaderSource(s,source);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;
  };
  const pr=gl.createProgram();
  gl.attachShader(pr,shader(gl.VERTEX_SHADER,`#version 300 es
  precision highp float;
  layout(location=0) in vec4 position;
  layout(location=1) in vec2 texCoord;
  out vec2 vUV;
  out float fresnel;
  void main(){
   gl_Position=vec4((position.x+40.)/1202.*2.-1.,1.-(position.y+40.)/1482.*2.,-position.z/500.,1.);
   vUV=texCoord;fresnel=position.w;
  }`));
  gl.attachShader(pr,shader(gl.FRAGMENT_SHADER,`#version 300 es
  precision highp float;
  in vec2 vUV;
  in float fresnel;
  uniform sampler2D artwork;
  uniform sampler2D eyelashes;
  uniform vec2 lidUV;
  uniform bool blueprint;
  out vec4 frag;
  void main(){
   
   vec2 a=floor(vUV*2.-.5)+.5,f=vUV*2.-a;
   vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),wm=w1+w2,mid=a+w2/wm;
   vec3 X=vec3(a.x-1.,mid.x,a.x+2.)/4096.,Y=vec3(a.y-1.,mid.y,a.y+2.)/4096.,wx=vec3(w0.x,wm.x,w3.x),wy=vec3(w0.y,wm.y,w3.y);
   vec4 color=vec4(0.);
   for(int j=0;j<3;j++)for(int i=0;i<3;i++)color+=texture(artwork,vec2(X[i],Y[j]))*wx[i]*wy[j];
   color.a=clamp(color.a,0.,1.);color.rgb=clamp(color.rgb,vec3(0.),vec3(color.a));
   if(vUV.x>404. && vUV.x<640. && vUV.y>233. && vUV.y<341.){
    vec4 lid=texture(eyelashes,(lidUV+(vUV-vec2(404.,233.))/vec2(236.,108.))/vec2(4.,9.));
    color=lid+color*(1.-lid.a);
   }
   if(!blueprint)color.rgb*=fresnel;
   frag=color;
  }`));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);
  function attr(location,size,data,usage){
    const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,data,usage);
    gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,size,gl.FLOAT,false,0,0);return buf;
  }
  attr(1,2,uv,gl.STATIC_DRAW);attr(0,4,xyz,gl.DYNAMIC_DRAW);
  const ix=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  const tex2=(src)=>{
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
    return t;
  };
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const color=tex2(colorMap),blue=tex2(lineMap);
  gl.activeTexture(gl.TEXTURE1);tex2(lids);
  gl.uniform1i(gl.getUniformLocation(pr,'artwork'),0);gl.uniform1i(gl.getUniformLocation(pr,'eyelashes'),1);
  const lidUV=gl.getUniformLocation(pr,'lidUV'),blueprint=gl.getUniformLocation(pr,'blueprint');
  gl.activeTexture(gl.TEXTURE0);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.disable(gl.DITHER);
  gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);
  let lost=false;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
  return (p,ink)=>{
   if(lost||gl.isContextLost())return null;
   gl.clear(gl.COLOR_BUFFER_BIT);
   const cell=ink?0:lidFrame;
   gl.uniform2f(lidUV,cell%4,Math.floor(cell/4));gl.uniform1i(blueprint,ink?1:0);
   gl.bindTexture(gl.TEXTURE_2D,ink?blue:color);gl.bufferSubData(gl.ARRAY_BUFFER,0,xyz);
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   return canvas
  };
 }
 // CPU renderer follows the very same triangle mesh on devices without WebGL. Fixed-point bilinear sampling.
 function software(){
  const size=typeof devicePixelRatio==='number'?Math.min(1,Math.max(.62,V.width/2420)):1;
  const canvas=blank(Math.round(ow*size),Math.round(oh*size)),g=canvas.getContext('2d',{willReadFrequently:true});
  const dw=canvas.width,dh=canvas.height,sx=dw/ow,sy=dh/oh;
  const pic=g.createImageData(dw,dh),dest=new Uint32Array(pic.data.buffer);
  const readSource=image=>{
    const c=blank(AW+1,AH+1),brush=c.getContext('2d',{willReadFrequently:true});brush.drawImage(image,0,0);
    return new Uint32Array(brush.getImageData(0,0,AW+1,AH+1).data.buffer);
  };
  const normal=readSource(colorMap),negative=readSource(lineMap),stride=AW+1;
  const tile=blank(bw,bh),tg=tile.getContext('2d',{willReadFrequently:true}),patch=[];
  for(let i=1;i<36;i++){
   tg.drawImage(A.portrait.img,bx,by,bw,bh,0,0,bw,bh);
   tg.drawImage(lids,(i%4)*bw*2,Math.floor(i/4)*bh*2,bw*2,bh*2,0,0,bw,bh);
   patch[i]=new Uint32Array(tg.getImageData(0,0,bw,bh).data.buffer);
  }
  function mix(a,b,k){
   const inv=256-k,m=16711935;
   return (((((a&m)*inv+(b&m)*k)>>>8)&m)|(((a>>>8&m)*inv+(b>>>8&m)*k)&0xff00ff00))>>>0;
  }
  function over(f,b){
   const top=f>>>24,back=b>>>24;
   if(top===255||!back)return f;if(!top)return b;
   const out=top+((back*(255-top)+127)/255|0);
   return (mix(b,f,Math.min(256,(top*256/out+.5)|0))&0xffffff)|(out<<24);
  }
  const mask=0xff000000;
  const xy=new Float32Array(uv.length);
  function raster(t,src){
    let ai=indices[t]*2,bi=indices[t+1]*2,ci=indices[t+2]*2;
    if(xy[bi+1]<xy[ai+1]){const k=ai;ai=bi;bi=k}
    if(xy[ci+1]<xy[ai+1]){const k=ai;ai=ci;ci=k}
    if(xy[ci+1]<xy[bi+1]){const k=bi;bi=ci;ci=k}
    const ax=xy[ai],ay=xy[ai+1],bx=xy[bi],by=xy[bi+1],cx=xy[ci],cy=xy[ci+1];
    const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay;
    let det=dx1*dy2-dx2*dy1;if(Math.abs(det)<.000001)return;
    const u0=uv[ai]-.5,v0=uv[ai+1]-.5,du1=uv[bi]-uv[ai],du2=uv[ci]-uv[ai],dv1=uv[bi+1]-uv[ai+1],dv2=uv[ci+1]-uv[ai+1];
    const ux=(du1*dy2-du2*dy1)/det,uy=(du2*dx1-du1*dx2)/det,vx=(dv1*dy2-dv2*dy1)/det,vy=(dv2*dx1-dv1*dx2)/det;
    for(let y=Math.max(0,Math.ceil(ay));y<cy&&y<dh;y++){
     const r=ax+dx2*(y-ay)/dy2,l=y<by?ax+dx1*(y-ay)/dy1:bx+(cx-bx)*(y-by)/(cy-by);
     const left=Math.max(0,Math.ceil(Math.min(l,r))),right=Math.min(dw,Math.ceil(Math.max(l,r)));
     let u=u0+(left-ax)*ux+(y-ay)*uy,v=v0+(left-ax)*vx+(y-ay)*vy;
     for(let j=y*dw+left,end=y*dw+right;j<end;j++,u+=ux,v+=vx){
      const x0=u|0,y0=v|0,k=y0*stride+x0,fx=((u-x0)*256)|0,fy=((v-y0)*256)|0;
      const a=src[k],b=src[k+1],c=src[k+stride],d=src[k+stride+1];
      if(!((a|b|c|d)&mask))continue;
      if((a&b&c&d)>>>24===255)dest[j]=mix(mix(a,b,fx),mix(c,d,fx),fy);
      else{const fade=(a>>>24)?a:((b>>>24)?b:((c>>>24)?c:d));
       const bridge=n=>(n>>>24)?n:fade&0xffffff;
       dest[j]=over(mix(mix(bridge(a),bridge(b),fx),mix(bridge(c),bridge(d),fx),fy),dest[j])}
     }
    }
  }
  const orig=normal.slice(by*stride,(by+bh)*stride);
  let blinked=false;
  return (p,ink)=>{
    const src=ink?negative:normal;
    if(!ink&&(blinked||lidFrame>0)){
      normal.set(orig,by*stride);blinked=lidFrame>0;
      if(blinked){
       const a=patch[lidFrame];
       for(let v=0;v<bh;v++)normal.set(a.subarray(v*bw,(v+1)*bw),(by+v)*stride+bx);
      }
    }
    for(let i=0,k=0;i<xyz.length;i+=4,k+=2){xy[k]=(xyz[i]+pad)*sx-.5;xy[k+1]=(xyz[i+1]+pad)*sy-.5}
    dest.fill(0);
    for(let k=0;k<indices.length;k+=3)raster(k,src);
    g.putImageData(pic,0,0);return canvas;
  };
 }
 let engine=null,soft=false;
 engine=gpu();if(!engine)throw Error('WebGL2 required for 4K');
 if(!engine){engine=software();soft=true}
 const cache=[null,null],frames=[-1,-1],chan=[null,null];
 function render(p,ink){
    const n=ink?1:0;
    if(frames[n]===p&&cache[n])return cache[n];
    sample(p);
    let source=engine(p,ink);
    if(!source)throw Error('Surface lost');
    if(!cache[n]){
      cache[n]=blank(source.width,source.height);chan[n]=cache[n].getContext('2d');
    }
    const g=chan[n],plate=cache[n];
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='copy';g.drawImage(source,0,0,plate.width,plate.height);
    g.globalCompositeOperation='source-over';
    g.setTransform(plate.width/ow,0,0,plate.height/oh,plate.width*pad/ow,plate.height*pad/oh);

    frames[n]=p;
    return plate;
 }
 return {render,pad,w,h,ow,oh,get renderer(){return soft?'raster':'webgl2'}};
}

const W=1920,H=1080,A=Object.create(null);
const blank=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let ice='#9AF5E8',sea='#3dbab9',scarlet='#fa5248',paper='#f1ebde',carbon='#0b1c2b',white='#f1fffe',blue='#6ad9ff';
let rig,body,dust,grain,glyphs,inkShadow,ghostA,ghostB;
function tint(src,color,k=1){
 const c=blank(Math.round(src.width*k),Math.round(src.height*k)),g=c.getContext('2d');
 g.drawImage(src,0,0,c.width,c.height);g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
 return c
}
function haze(color){
 const c=blank(100,100),g=c.getContext('2d'),v=g.createRadialGradient(50,50,0,50,50,50);
 v.addColorStop(0,color);v.addColorStop(.2,color+'77');v.addColorStop(.6,color+'20');v.addColorStop(1,color+'00');
 g.fillStyle=v;g.fillRect(0,0,100,100);return c
}
async function prepare(){
 await Promise.all(Object.entries(textures).map(async([key,[x,y,w,h,u]])=>{
  A[key]={x,y,w,h,img:await bitmap(key,u)};
 }));
 const hair=makeMakiHair();body=performanceRig(hair);if(A.portrait)rig=liveSurface(body,hair);
 for(const [key,c] of [['ice',ice],['red',scarlet],['white',white]])A[key]={img:haze(c)};
 for(const [key,c] of [['icy',ice],['hot','#c73c3b']])A[key]={...A.title,img:tint(A.title.img,c)};
 const m=blank(256,256),g=m.getContext('2d'),a=g.createImageData(256,256);let seed=4037;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let i=0;i<a.data.length;i+=4){const col=rnd()<.5?0:255;a.data[i]=a.data[i+1]=a.data[i+2]=col;a.data[i+3]=Math.round(rnd()*6)}
 g.putImageData(a,0,0);grain=ctx.createPattern(m,'repeat');grain.setTransform(new DOMMatrix().scale(.5,.5));
 dust=Array.from({length:45},(_,j)=>[rnd()*2048,rnd()*1260,rnd(),(j%3)+1]);
 glyphs=Array.from({length:125},(_,i)=>{let h=1+(.18+Math.pow(rnd(),1.45))*(15*bell(i,13,6)+11*bell(i,27,4)+21*bell(i,65,8)+6*bell(i,76,11)+12*bell(i,103,4)+8*bell(i,116,5));return [h,.64+.5*rnd()]});
 inkShadow=blank(1828,2254);ghostA=blank(1020,1258);ghostB=blank(1020,1258);
}
function plate(g,key,dx=0,dy=0){
 const s=A[key];g.drawImage(kit.plate(key,s),s.x+dx,s.y+dy,s.w,s.h)
}
const box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
function line(g,x,y,X,Y,c,w=1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function ring(g,x,y,r,c,w=1,a=0,b=TAU){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()}
function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
function label(g,s,x,y,size,c,align='left'){g.fillStyle=c;g.font='bold '+size+'px Consolas, monospace';g.textAlign=align;g.fillText(s,x,y)}
function shine(g,x,y,r,a,key='ice'){
 if(a<=.002)return;g.save();g.globalAlpha*=clamp(a);g.globalCompositeOperation='lighter';g.drawImage(A[key].img,x-r,y-r,2*r,2*r);g.restore()
}
function glint(g,x,y,k,c=white){
 if(k<.01)return;g.save();g.translate(x,y);g.rotate(-.16);g.globalAlpha*=min(1,k*.9);
 g.fillStyle=c;g.beginPath();
 for(let i=0;i<8;i++){const a=i*PI/4;g.lineTo(cos(a)*k*(i%2?1.55:14),sin(a)*k*(i%2?1.34:9))}
 g.closePath();g.fill();g.restore();shine(g,x,y,23*k,k*.46)
}
function pathVals(v,origin,step,x){const k=clamp((x-origin)/step,0,v.length-1.0001),j=k|0;return v[j]+(v[j+1]-v[j])*(k-j)}
const plotVals=(v,x)=>pathVals(v,-2,2,x),inkVals=(v,x)=>pathVals(v,78,3,x);
const facePoint=(x,y,key='body')=>{const [u,v]=body.point(x,y,key);return [500+.786*(u-561),603+.786*(v-701)]};
function tape(g,s){
 const {p,a,hit,X,b}=s;
 g.save();
 g.beginPath();g.moveTo(0,0);g.lineTo(630,0);g.lineTo(1520,903);g.lineTo(0,910);g.closePath();g.clip();
 plate(g,'n37',-32*sin(a)-13*hit,7*sin(2*a));
 const x=1100-1350*fract(3*p+.12);
 const m=clamp((x+30)/135)*clamp((1000-x)/142);
 if(m>.001){
  g.save();g.beginPath();g.moveTo(0,118);g.lineTo(625,118);g.lineTo(958,451);g.lineTo(958,777);g.lineTo(225,777);g.lineTo(0,582);g.closePath();g.clip();
  const grd=g.createLinearGradient(x,0,x+142,0);grd.addColorStop(0,'#a2fff133');grd.addColorStop(1,'#98fff000');
  g.globalAlpha=.58*m;box(g,x,118,145,665,grd);box(g,x,118,1.6,660,ice);
  for(const [v,c] of [[cfg.speed,ice],[cfg.brake,blue]]){
   const y=plotVals(v,x);g.globalAlpha=.84*m;ring(g,x,y,10,c,1.2);dot(g,x,y,3.3,white);shine(g,x,y,35,.7);
   g.globalAlpha=.88*m;g.beginPath();g.strokeStyle=white;g.lineWidth=2;
   for(let j=0;j<67;j+=2)g.lineTo(x+j,plotVals(v,x+j));
   g.stroke()
  }
  g.restore()
 }
 g.globalAlpha=.88+.12*sin(5*a);plate(g,'plot');g.restore();
 g.save();g.translate(633,0);g.rotate(PI/4);g.beginPath();g.rect(-24,-20,1124,52);g.clip();
 for(let i=0;i<3;i++){
   const q=fract(p*(2+i)+i*.31),l=125+90*i;
   box(g,1162-q*1570,-15+i*8,l,3.3,[sea,carbon,scarlet][i])
 }
 g.restore();
 g.save();g.translate(-5,719);g.rotate(PI/4);g.globalAlpha=.86;
 for(let j=0;j<11;j++){
  const u=fract((j+1)/11-p);g.globalAlpha=.8*sin(u*PI)**2;g.strokeStyle=ice;g.lineWidth=2;g.beginPath();g.moveTo(500*u+8,-19);g.lineTo(500*u-2,-11);g.lineTo(500*u+8,-3);g.stroke()
 }
 g.restore();plate(g,'legend');
 g.save();g.globalAlpha=.57+.38*cos(9*a);box(g,65,54,34,7,b?white:ice);g.restore();
 if(b){
   g.save();g.globalAlpha=.33;g.strokeStyle='#41b9df';g.lineWidth=.77;g.beginPath();
   for(let i=0;i<W;i+=40){g.moveTo(i,0);g.lineTo(i,H)}for(let j=0;j<H;j+=40){g.moveTo(0,j);g.lineTo(W,j)}g.stroke();
   g.globalAlpha=.65;
   for(let j=0;j<5;j++){const r=304+22*j;ring(g,477,363,r,ice,.9,-a*(1+j%2)+j,-a*(1+j%2)+j+PI*.54)}
   g.restore()
 }
}
function radio(g,s){
 const {a,p,t,b,tx,rx,amp,hit,burst}=s;
 plate(g,'voice');
 const u=t<1.75?ss(.05,1.73,t)*42:42+ss(1.93,3.8,t)*83;
 g.save();
 for(let i=0;i<125;i++){
  const [h,r]=glyphs[i],v=i<42?rx:amp;
  const wave=.92+.33*sin(10*a+i*.434)+.15*cos(18*a-i*.218);
  const level=h*(wave+.58*v+.24*hit)+.85;
  const active=bell(i,u,11)*gate(t,.08,.28,3.63,3.97);
  g.globalAlpha=clamp(.58+.35*wave+active);box(g,1391+i*1.93,605-level,1.22,level*(1+r),active>.4?white:i<42?'#91b7c3':ice);
 }
 const x=1391+u*1.93,z=gate(t,.08,.31,3.66,4.07);
 g.globalAlpha=.7;line(g,1473.5,583,1473.5,626,ice);g.beginPath();g.moveTo(1469,574);g.lineTo(1478,574);g.lineTo(1473.5,581);g.fillStyle=ice;g.fill();
 g.globalAlpha=z;box(g,x,580,1.8,51,paper);shine(g,x,605,55,.75);g.restore();
 const color=tx>.45?scarlet:ice;
 dot(g,1395,666,4.2,color);g.save();
 for(let j=0;j<2;j++){const f=fract(p*7+j*.5);g.globalAlpha=(1-f)**2*(.66+tx*.34);ring(g,1395,666,5+f*(14+tx*15),color,1.6)}
 g.restore();
 shine(g,1395,666,20+16*amp,.21+.52*amp,tx>.45?'red':'ice');
 if(tx>.001){
  g.save();g.globalAlpha=.76*tx;
  const w=ss(2,3.58,t)*383;
  box(g,1458,686,w,1.7,ice);box(g,1457+w,684,3,5,paper);g.restore()
 }
}
function credits(g,s){
 const {p,a,X,b,burst,hit}=s;
 plate(g,'team');
 if(burst>.015&&!b){
   g.save();g.beginPath();g.rect(1129,220,738,186);g.clip();g.globalAlpha=.54*burst;plate(g,'icy',11*burst,-2);plate(g,'hot',-12*burst,4);g.restore()
 }
 plate(g,'title'+X);
 if(burst>.1&&!b){g.save();g.beginPath();g.rect(1142,290,710,5);g.rect(1142,354,710,9);g.clip();plate(g,'title',-16*burst);g.restore()}
 g.save();g.beginPath();g.rect(1216,496,627,8);g.clip();
 for(let i=0;i<2;i++){
  const x=1842-626*fract(4*p)+i*626;
  box(g,x-141,498.3,111,3.25,ice);box(g,x-22,498.3,22,3.25,paper);
 }
 g.restore();
 const u=fract(p*5);g.save();g.globalAlpha=sin(u*PI)**2;box(g,1870,205+300*(1-u),10,3,ice);g.restore();
 g.save();g.globalAlpha=(.35+.5*hit)*sin(PI*fract(4*p))**2;box(g,1146+129*fract(4*p),54,2,21,ice);g.restore();
 radio(g,s)
}
function journal(g,s){
 const {a,t,p,b,X,hit}=s;
 const dx=-4.7*(1-cos(a))-6*hit,dy=-4*(1-cos(2*a))-5*hit;
 const f=fract(2*p+.46),m=sin(PI*f)**2;
 g.save();g.translate(dx,dy);plate(g,'note'+X);
 g.save();g.translate(1241,821);g.rotate(-5.7*PI/180);
 let x=78+605*f;
 g.globalAlpha=.79*m;line(g,x,81,x,281,b?ice:'#184c5b',1);
 cfg.laps.forEach((v,j)=>{const y=inkVals(v,x);dot(g,x,y,4.5,b?[white,ice,scarlet][j]:['#152632','#115998','#bf2426'][j]);dot(g,x,y,1.7,b?carbon:paper)});
 g.restore();
 g.translate(1575,976);g.rotate(.012*sin(2*a)-.009*hit);g.translate(-1575,-976);
 plate(g,'pen'+X,5*sin(2*a),2.2*sin(3*a)-4.1*hit);
 glint(g,1576+5*sin(2*a),976+2.2*sin(3*a)-4*hit,1.23*bell(t,5,.24)+1.02*bell(t,11.37,.25));
 g.restore()
}



const pitSparks=(()=>{
 let z=3799;
 const rng=()=>((z=Math.imul(1664525,z)+1013904223>>>0)/4294967296);
 const cloud=Array.from({length:125},(_,i)=>({
    phase:rng(),turns:4+Math.floor(rng()*5),dir:PI*(i%4===0?.52+1.48*rng():1.27+.53*rng()),r:1.29*rng()+.47,
    distance:64+181*rng(),side:(rng()-.56)*1.24,gain:.45+.55*rng(),white:i%3===2,red:i%19===0,line:i%5===0
 }));
 return (g,s)=>{
   if(!signalOn)return;
   const {p,t,a,b,hit,amp,rx}=s,k=clamp(amp+rx+.42*hit);
   g.save();g.translate(954,858);
   g.globalCompositeOperation='lighter';
   for(let i=0;i<cloud.length;i++){
     const m=cloud[i],u=fract(m.phase+p*m.turns+.021*sin(3*a+m.dir));
     const q=m.dir+m.side*(u-u*u*.61)+.048*sin(m.phase+2*a);
     const v=clamp(voiceAt(t-u*.42)+rxAt(t-u*.55)+.51*hit);
     const r=76+m.distance*u*(1+.14*v);
     const x=r*cos(q)-u*29,y=r*sin(q)-u*u*84;
     const alpha=m.gain*ss(0,.23,u)*(1-ss(.58,1,u))*(.61+.31*v+.15*cos(u*8+m.phase+8*a))*ss(-143,-70,x)*ss(312,224,x)*ss(161,88,y)*ss(-390,-306,y);
     if(alpha<.018)continue;
     const col=m.red?scarlet:m.white?white:b?blue:ice;
     if(m.r>1.22){g.globalAlpha=.42*alpha;g.drawImage(A[m.red?'red':'ice'].img,x-9,y-9,18,18)}
     g.globalAlpha=alpha;
     if(b||m.line)line(g,x,y,x-(3+10*v)*cos(q),y-(3+11*v)*sin(q),col,m.r*.85);
     else if(i%11===1){const d=3*m.r;line(g,x-d,y,x+d,y,white,1);line(g,x,y-d,x,y+d,white,1)}
     else dot(g,x,y,m.r*(.93+v*.35),col)
   }
   g.restore()
 }
})();
function cans(g,s){
 const {t,p,a,amp,rx,b,hit}=s;
 const x=-3.7*(1-cos(a))-.9*hit,y=-2.6*(1-cos(2*a))-1.6*hit;
 g.save();g.translate(x,y);
 pitSparks(g,s);
 const level=clamp(rx+.71*amp+.38*hit);
 g.save();g.translate(953,859);
 for(let i=0;i<3;i++){
  const f=fract(8*p+i/3),r=101+69*f;
  g.globalAlpha=(.14+.79*level)*sin(PI*f)**2;
  ring(g,0,0,r,i===0?white:ice,i===0?1.36:.88,2.94,5.93);
 }
 if(b||level>.01){
  g.globalAlpha=b?.91:level*.85;
  for(let i=0;i<70;i++){
   const ang=TAU*i/70+.32*sin(2*a);
   if(sin(ang)>.68)continue;
   const l=99+(i%5===0?13:4)+level*6*(1+sin(ang*9+a*14));
   line(g,96*cos(ang),96*sin(ang),l*cos(ang),l*sin(ang),i===40?scarlet:ice,i%5===0?1.9:1);
  }
 }
 // The radio expansion follows the previous two-second accent; its origin is now on the table.
 const u=(t-1.95)/1.95;
 if(!b&&u>0&&u<1){
  const energy=ss(0,.12,u)*(1-ss(.47,.99,u));
  for(let i=0;i<3;i++){
   const f=clamp((u-.091*i)*1.43),advance=1-(1-f)**4;
   if(!f||f>=1)continue;
   const r=75+advance*(450-44*i);
   g.globalAlpha=.89*energy*(1-ss(.6,1,f));
   g.setLineDash(i===1?[7,13]:[]);
   ring(g,0,0,r,[ice,paper,scarlet][i],1.6+(1-advance)*5,3.54,5.62);
   if(i===0)for(let j=0;j<23;j++){
     const q=3.60+j*.089,l=j%7===0?77:8+j%3*5;
     line(g,(r-6)*cos(q),(r-6)*sin(q),(r+l)*cos(q),(r+l)*sin(q),j%4?ice:paper,j%7?1.2:2)
   }
  }
 }
 g.restore();plate(g,'gear'+s.X);
 shine(g,915,702,25,.15+.47*level,'red');
 glint(g,937,791,.9*bell(t,1.03,.155)+.85*bell(t,7.89,.144));
 shine(g,945,887,47,.75*level);shine(g,1174,886,43,.39*amp);
 if(b){
   g.save();g.globalAlpha=.93;
   line(g,1023,751,1092,684,ice);line(g,1092,684,1157,684,ice);
   dot(g,1092,684,3.1,white);label(g,'CH '+kit.project.text.number,1095,675,16,ice);
   ring(g,953,856,73,ice,1.2,.95,2.94);
   g.restore()
 }
 g.restore()
}
function timingScreen(g,s){
 const {p,a,t,hit,b}=s;
 g.save();g.translate(-2*(1-cos(a*2)),3*(1-cos(a))+.8*hit);
 plate(g,'time'+s.X);
 g.transform(1,.0524,-.216,1,0,889.6);
 const f=fract(p*3+.01),u=fract(3*f),lap=(3*f)|0;
 g.save();g.beginPath();g.rect(-18,17,448,202);g.clip();
 g.globalCompositeOperation='lighter';
 const e=sin(PI*u)**.67;
 const c=[ice,blue,'#eeb265'][lap];
 g.globalAlpha=.13*e;
 box(g,0,98+23*lap,428,22.8,c);
 g.globalAlpha=.95*e;
 box(g,32,118.8+23*lap,30,1.5,c);
 box(g,80,118.8+23*lap,u*348,1.18,c);
 shine(g,80+u*348,118.7+23*lap,18,.5);
 g.globalAlpha=.5*e;
 box(g,378+lap*13,56,11,10.5,lap===2?'#ffbd21':ice);
 g.globalAlpha=1;
 const x=715-1180*fract(p*3+.116);
 const ray=g.createLinearGradient(x,0,x+112,0);
 ray.addColorStop(0,'#76d8ff00');ray.addColorStop(.33,'#9edfff1d');ray.addColorStop(.35,'#ebffff25');ray.addColorStop(1,'#82b7ff00');
 g.save();g.transform(1,0,-.68,1,0,0);box(g,x,16,112,214,ray);g.restore();
 g.globalAlpha=.14;box(g,0,17+175*fract(10*p),436,1.2,b?blue:white);
 g.restore();
 shine(g,443,27,17,.58+.34*sin(10*a));glint(g,237-310*fract(3*p+.3),2.2,1.1*bell(t,3.98,.22)+.86*bell(t,8.92,.17));
 g.restore()
}

function recolor(c,src,color){
 const g=c.getContext('2d');
 g.globalCompositeOperation='copy';g.drawImage(src,0,0,c.width,c.height);
 g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);
}
function actor(g,s){kit.actor(index,g,s.p,s.b,s.k,()=>paintRig(g,s))}
function paintRig(g,s){
 const {p,b,a,burst,hit,amp,t,tx}=s,img=rig.render(p,b);
 g.save();g.translate(500,603);g.scale(.786,.786);g.translate(-561,-701);
 const whole=(u,x=0,y=0)=>g.drawImage(u,x-40,y-40,1202,1482);
 if(!b){
   recolor(inkShadow,img,'#020b16');
   g.globalAlpha=.50;whole(inkShadow,6,7);
   recolor(ghostA,img,'#64e6db');
   g.save();g.beginPath();g.rect(-30,331,1220,1100);g.clip();g.globalAlpha=.72;whole(ghostA,-7.3,3.4);g.restore();
   recolor(inkShadow,img,'#f3e8d8');g.globalAlpha=.61;
   whole(inkShadow,-1.55,.2);whole(inkShadow,1.55,-.3);
   if(burst>.035){
    recolor(ghostB,img,'#ee4945');
    g.globalAlpha=.49*burst;whole(ghostB,-14*burst,7*burst);g.globalAlpha=.6*burst;whole(ghostA,18*burst,-5*burst)
   }
 }
 g.globalAlpha=1;whole(img);
 if(burst>.14&&!b){
  for(const [y,h,o,dir] of [[132,11,7,-1],[542,11,6,1],[692,10,15,-1],[829,10,12,1],[1106,20,15,-1]]){
   const j=dir*o*burst*cos(23*a+y);
   g.save();g.globalAlpha=.87*burst;g.beginPath();g.rect(0,y,y>950?788:1122,h);g.clip();whole(img,j,0);g.restore()
  }
 }

 g.restore();
 if(b)return;
 const flash=gate(t,3.95,4.17,4.62,4.88)+gate(t,10.94,11.16,11.47,11.8);
 if(flash>.001){
  const f=t<6?ss(3.95,4.88,t):ss(10.94,11.8,t);
  for(const [x,y,j] of [[499,295,.25],[622,254,0]]){
    const r=clamp((f-j)/.66),[gx,gy]=facePoint(x-76*r,y+19*r);
    glint(g,gx,gy,1.08*flash*sin(PI*r));
  }
 }
 const gem=(x,y,c,k='body')=>{if(c>.01)glint(g,...facePoint(x,y,k),c)};
 gem(674,180,1.1*bell(t,.79,.194)+.98*bell(t,9.19,.186));
 gem(753,722,.96*bell(t,3.4,.185)+.78*bell(t,12.21,.25));
 gem(607,957,1.05*bell(t,4.02,.21)+.78*bell(t,8.28,.22),'pass');
 gem(389,413,1.16*bell(t,2.18,.22)+.97*bell(t,11.96,.19),'cup');
 const cl=gate(t,1.69,2.11,3.21,3.64)+gate(t,11.52,11.92,12.31,12.74);
 if(cl>.002){
  const u=t<5?ss(1.69,3.64,t):ss(11.52,12.74,t),j=387+u*103;
  const [x,y]=facePoint(j,432+.0028*(j-423)**2,'cup');
  glint(g,x,y,1.17*cl);
  const [x1,y1]=facePoint(470,458,'cup'),[x2,y2]=facePoint(458,595,'cup');
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha=cl*.43;
  const r=(u-.5)*15;
  const lit=g.createLinearGradient(x1+r,y1,x2+r,y2);
  lit.addColorStop(0,'#a5feff00');lit.addColorStop(.48,'#c8fcfd');lit.addColorStop(.92,'#77dfff00');
  line(g,x1+r,y1,x2+r,y2,lit,2.3);g.restore()
 }
}
function focusGuides(g,s){if(kit.replaced(index))return;
 const [x,y]=kit.coord(index,facePoint(649,188));
 g.save();g.globalAlpha=.8;
 const w=-s.a*2;
 for(let j=0;j<40;j++){
  const q=j*TAU/40+w;if(cos(q)<-.4||sin(q)>.76)continue;
  line(g,x+41*cos(q),y+41*sin(q),x+cos(q)*(j%5?45:52),y+sin(q)*(j%5?45:52),ice,j%5?1:1.7)
 }
 ring(g,x,y,38,white,1,-1.34,.75);
 line(g,x+33,y-18,648,200,ice);line(g,648,200,736,200,ice);dot(g,648,200,3,white);
 if(kit.edits.surname){
  label(g,'',658,192,15,ice);
  const span=g.measureText('SAE').width;
  g.fillText(' / 00',658+span,192);
  g.fillText(Array.from(kit.project.text.surname).slice(0,3).join(''),658,192,span)
 }else label(g,'SAE / 00',658,192,15,ice);
 g.restore()
}
function calibration(g,s){if(kit.replaced(index))return;
 focusGuides(g,s);
 const [x,y]=kit.coord(index,facePoint(604,995,'pass'));
 g.save();g.globalAlpha=.88;
 ring(g,x,y,12,ice,1.3);dot(g,x,y,2.6,white);line(g,x,y,561,815,ice);line(g,561,815,644,815,ice);dot(g,561,815,3,scarlet);
 label(g,'PIT / '+kit.project.text.number,565,806,16,ice);
 g.restore()
}
function rasterMarks(g,s){
 const {p,a,t,hit,b}=s;
 for(const [x0,y0,z,f] of dust){
   const x=fract(x0/2048-p*f)*2048-64,y=fract(y0/1260-p*f)*1260-90;
   if(x>1090&&y<802)continue;
   const w=.5+.5*sin(4*a+x0);
   if(x>190&&x<834&&y<631)continue;
   g.save();g.globalAlpha=(.14+hit*.28)*w;const l=1.7+z*6;
   line(g,x,y,x+l,y+l,ice,z*1.7+.6);g.restore()
 }
 for(const [x,y,off] of [[1022,521,1],[1117,610,3],[84,483,5],[1801,151,6]]){
  g.save();g.translate(x+6*sin(a*2+off),y+5*sin(3*a+off));g.rotate(a+off);
  g.globalAlpha=.46+.28*sin(4*a+off);g.lineWidth=1.42;g.strokeStyle=ice;g.strokeRect(-4.2,-4.2,8.4,8.4);g.restore()
 }
}

function world(g,s){
 g.save();plate(g,'base'+s.X);kit.background(index,g,s.b);tape(g,s);rasterMarks(g,s);
 if(kit.scene(index).prop)cans(g,s);actor(g,s);credits(g,s);if(kit.scene(index).front){journal(g,s);timingScreen(g,s);}
 if(s.b)calibration(g,s);kit.effects(index,g,s.p,s.b,s.k);g.restore()
}
function receive(g,s){if(kit.replaced(index))return;
 const t=s.t;
 if(t<=1.95||t>=3.9)return;
 const u=(t-1.95)/1.95,energy=ss(0,.12,u)*(1-ss(.47,.99,u));
 g.save();g.globalAlpha=energy;
 for(const [yy,w,col] of [[127,251,ice],[135,146,paper],[719,128,sea],[860,188,scarlet],[869,138,ice]]){
   const side=yy>690;box(g,side?W-w*energy:0,yy,w*energy,yy===135?1:3,col)
 }
 g.restore()
}

function strip(g,lo,hi){
 g.beginPath();g.moveTo(lo,-12);g.lineTo(hi,-12);g.lineTo(hi+H+24,H+12);g.lineTo(lo+H+24,H+12);g.closePath()
}
function bevel(g,x,size,c,alpha){
 g.save();g.globalAlpha=alpha;g.fillStyle=c;strip(g,x,x+size);g.fill();g.restore()
}
// Ice blades follow the mirrored direction of Maki's measuring scale.
function scan(g,s,tech){
 const {t}=s;
 const sweep=t>=5.25&&t<8.25,reverse=t>=12&&t<13.95;
 if(!sweep&&!reverse)return;
 const u=sweep?(t-5.25)/3:(t-12)/1.95;
 let lo,hi;
 if(sweep){
  lo=2050-3370*ss(.032,.48,u);hi=2250-3610*ss(.505,.968,u);
 }else{
  const v=ss(.061,.944,u),x=-1950+4550*v,w=510*sin(PI*u)+83;lo=x-w;hi=x+w
 }
 if(hi<-1210||lo>2020)return;
 const a=sin(PI*u);
 g.save();strip(g,lo,hi);g.clip();world(g,tech);
 
 g.save();g.globalAlpha=a*.27;g.fillStyle='#1c94bf';
 for(let j=0;j<15;j++){g.fillRect(0,fract(s.p*3+j/15)*H,W,.85)}g.restore();
 g.restore();
 for(let side=0;side<2;side++){
  const x=side?hi:lo,dir=side?1:-1;
  if(x<-1260||x>2100)continue;
  bevel(g,x-3,6,white,.99);bevel(g,x+dir*7,dir*36*a,side?ice:'#258e9b',.96);
  bevel(g,x+dir*(16+36*a),dir*11,side?scarlet:ice,.98);
  bevel(g,x+dir*(35+36*a),dir*3,paper,.94);
  g.save();g.translate(x+12,0);g.transform(1,0,1,1,0,0);g.globalAlpha=.94;
  for(let i=-6;i<76;i++){const y=15*(i+5*fract(4.2*u));box(g,dir*9,y,dir*(i%5===0?22:9),1.2,carbon)}
  g.restore()
 }
}
function band(g,x,y,w,h,skew){
 g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y);g.lineTo(x+w+skew,y+h);g.lineTo(x+skew,y+h);g.closePath()
}
function inset(g,s,tech){
 const t=s.t;if(t<9.3||t>10.95)return;
 const z=gate(t,9.3,9.69,10.51,10.95);
 if(z<.003)return;
 const x=-995+953*z,sk=82;
 // A sliding register of the glasses, cup lid and steel hair clip.
 g.save();band(g,x-90,133,876,314,sk);g.clip();
 plate(g,'baseX');kit.background(index,g,true);plate(g,'plot');actor(g,tech);focusGuides(g,tech);
 g.restore();
 g.save();g.globalAlpha=z;
 line(g,0,131,x+785,131,ice,5);line(g,0,449,x+867,449,scarlet,3);
 line(g,x+784,132,x+866,448,white,6);line(g,x+800,133,x+882,448,ice,2);g.restore();
 // T06 zoom: three recorded curves, in the same distance domain as the handwriting.
 const right=2020-890*z,y0=749;
 g.save();band(g,right-65,y0,1010,256,79);g.clip();
 box(g,1040,730,930,320,'#071d2c');
 g.translate(right,0);
 for(let j=-4;j<34;j++)line(g,j*32,y0,j*32,1013,'#234252',.8);
 for(let j=0;j<11;j++)line(g,-120,y0+j*24,865,y0+j*24,'#214454',.71);
 label(g,'T06',12,794,36,paper);label(g,'FL  /  WHEEL SPEED',102,790,19,ice);label(g,'01',567,791,17,paper);label(g,'02',654,791,17,ice);label(g,'03',739,791,17,scarlet);
 [paper,ice,scarlet].forEach((c,j)=>{box(g,536+j*86,782,24,2,c);g.strokeStyle=c;g.lineWidth=j===1?3.1:2;g.beginPath();for(let i=0;i<=830;i+=3){const x=104+i*.51;g.lineTo(i,819+(inkVals(cfg.laps[j],x)-110)*1.08)}g.stroke()});
 const offset=120+510*ss(9.42,10.86,t);
 line(g,offset,806,offset,997,white,1.3);
 for(let j=0;j<3;j++){const y=819+(inkVals(cfg.laps[j],104+offset*.51)-110)*1.08;dot(g,offset,y,5,[paper,ice,scarlet][j]);dot(g,offset,y,2,carbon)}
 ring(g,377,935,39,scarlet,1.6,s.a*3,5.79+s.a*3);label(g,'L02',457,966,17,ice);line(g,446,959,415,943,ice);
 g.restore();
 g.save();g.globalAlpha=z;line(g,right-64,y0,W,y0,ice,5);line(g,right+12,y0+255,W,y0+255,white,3);line(g,right-65,y0,right+14,y0+256,paper,5);line(g,right-79,y0,right,y0+256,scarlet,2);g.restore()
}
function drawAt(seconds,wire=false){
 Object.assign(cfg.motion,kit.project.motion);
 [paper,carbon,scarlet,ice]=kit.project.colors;sea=kit.changed?kit.project.colors[4]:'#3dbab9';
 const p=wrapPhase(seconds/15),a=TAU*p,t=p*15,k=computeKineticState(p);
 const burst=max(k.surge,k.splitIntensity),hit=max(burst,k.slashIntensity,k.counterIntensity);
 body.update(p);
 const s={p,a,t,k,hit,burst,tx:taps(t),amp:voiceAt(t),rx:rxAt(t),X:'',b:false},tech={...s,X:'X',b:true,burst:0};
 const z=1+(.61*k.zoomKick+.0045*(1-cos(a*2)))*kit.project.motion.camera;
 const g=ctx;
 g.setTransform(V.width/W,0,0,V.height/H,0,0);g.save();
 g.translate(960-.54*k.shakeX*kit.project.motion.camera,540+.53*k.shakeY*kit.project.motion.camera);g.scale(z,z);g.translate(-960,-540);
 if(wire)world(g,tech);else{world(g,s);if(cfg.motion.surge&&kit.particles)receive(g,s);if(t<10?cfg.motion.sweep:cfg.motion.reverse)scan(g,s,tech);if(cfg.motion.split)inset(g,s,tech)}
 g.restore();g.fillStyle=grain;g.fillRect(0,0,W,H)
}


return {prepare,drawAt,facePoint,cfg,A,get grain(){return grain},get engine(){return rig?.renderer||'poster'}};
})();

// The last reverse scan completes before the new shutter crosses the portrait.
// Smoothly move from the shutter speed to a quieter drift and back.
// An integrated smoothstep keeps both velocity and acceleration continuous.
const startCut=13.18,cutLength=1.80;
function rampIntegral(x){
 const w=.103;
 if(x<=-w)return 0;
 if(x>=w)return x;
 const k=(x+w)/(2*w);
 return w*k*k*k*(2-k)
}
function cutTime(elapsed,outbound){
 if(elapsed<=0)return 0;
 if(elapsed>=cutLength)return 1;
 // The radio aperture fills the canvas earlier than the diagonal race shutter.
 const inPoint=outbound ? .425 : .398, outPoint=outbound ? .575 : .536;
 const travel=1.29, a=inPoint*travel, b=cutLength-(1-outPoint)*travel;
 const drift=(outPoint-inPoint)/(b-a);
 return elapsed/travel+(drift-1/travel)*(rampIntegral(elapsed-a)-rampIntegral(elapsed-b))
}
const g=ctx,W=1920,H=1080;let P='#E9E4DA',K='#11202c',N='#081c2c',R='#c72e2a',D='#074556',C='#97eee1',A='#d9fff8',Verm='#fa5147',Gold='#edbb73';
const original=[P,K,R,C,D];let leftWave,rightWave;
const {sin,cos,PI,min,max,abs,sqrt,pow}=Math,T=2*PI;
const sat=t=>min(1,max(0,t)),lin=(a,b,x)=>sat((x-a)/(b-a)),s=(a,b,x)=>{let z=lin(a,b,x);return z*z*(3-2*z)};
const pass=(a,b,x)=>{let q=lin(a,b,x);return .15*q+.85*(.5-.5*cos(PI*q))},mix=(a,b,u)=>a+u*(b-a);
function inside(path,fn){g.save();g.clip(path);fn();g.restore()}
function pivot(x,y,theta,scale,fn){g.save();g.translate(x,y);g.rotate(theta);g.scale(scale,scale);fn();g.restore()}
function fill(color,x=0,y=0,w=W,h=H){g.fillStyle=color;g.fillRect(x,y,w,h)}
function stroke(color,w){g.lineWidth=w;g.strokeStyle=color;g.stroke()}
function rule(x,y,X,Y,c,w=1){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);stroke(c,w)}
function arc(x,y,r,c,w=1,a=0,b=T){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,a,b);stroke(c,w)
}
function disk(x,y,r,c){
 if(r<=0)return;g.beginPath();g.arc(x,y,r,0,T);g.fillStyle=c;g.fill()
}
function slash(a,b){
 const q=new Path2D();q.moveTo(W-a-6,-6);q.lineTo(W-b-6,-6);q.lineTo(W-b+H+6,H+6);q.lineTo(W-a+H+6,H+6);q.closePath();return q;
}
function bar(a,w,c){g.fillStyle=c;g.fill(slash(a,a+w))}
function reg(x,y,r,c){
 rule(x-r,y,x+r,y,c,1.2);rule(x,y-r,x,y+r,c,1.2)
}
function marker(x,y,r,c){pivot(x,y,PI*.25,1,()=>{g.lineWidth=1.7;g.strokeStyle=c;g.strokeRect(-r,-r,2*r,2*r)})}
function type(str,x,y,size,col,tracking,align='left',font='Arial',weight=900){
 duoCaption(g,kit,str,x,y,size,col,tracking,align,font,weight);
}
function grain(){
 g.save();g.globalAlpha=.97;g.fillStyle=first.grain;g.fillRect(0,0,W,H);g.restore()
}
function speedTicks(cx,cy,r,n,angle,thick,mist,ink){
 pivot(cx,cy,angle,1,()=>{
   for(let i=0;i<n;i++){
     const major=i%10===0,l=major?thick*1.42:i%5===0?thick:thick*.42;
     fill(major?ink:mist,r-l,major?-1.65:-.7,l,major?3.3:1.4);g.rotate(T/n)
   }
 })
}
function pennant(x,y,dir,palette){
 pivot(x,y,-PI*.25,1,()=>{
   for(let d=0;d<palette.length;d++)fill(palette[d],0,d*14*dir,54,9)
 })
}
function crestAt(x,y,sz,colors){
 if(kit.logo(g,x,y,sz))return;
 pivot(x,y,0,sz/998,()=>{g.translate(-627,-636);crest.forEach((path,i)=>{g.fillStyle=colors[i];g.fill(path)})})
}
function number(x,y,sz,color,edge,thin){
 if(kit.project.text.number!=='37')return duoNumber(g,kit.project.text.number,x-34*sz,y,320*sz,179*sz,color,thin||0);
 g.save();g.translate(x,y);g.transform(sz,0,-.232*sz,sz,0,0);
 if(thin){
   g.strokeStyle=color;g.lineWidth=thin/sz;for(let i=0;i<2;i++)g.stroke(digits[i])
 }else{
   [color,color,edge,P,R].forEach((c,i)=>{g.fillStyle=c;g.fill(digits[i])});
   fill(R,1,46,63,3)
 }
 g.restore();
}
const fieldGrids=[];
function drafting(blue){
 const id=+blue;
 if(!fieldGrids[id]){
  const v=Object.assign(document.createElement('canvas'),{width:160,height:160}),k=v.getContext('2d');
  k.fillStyle=blue?'#8aefff1b':'#153c4a18';k.fillRect(0,0,1.5,160);k.fillRect(0,0,160,1.5);
  k.fillStyle=blue?'#8ceedb2b':'#23536a25';
  for(let j=0;j<8;j++)for(let i=0;i<8;i++)k.fillRect(i*20,j*20,2,2);
  fieldGrids[id]=g.createPattern(v,'repeat')
 }
 g.fillStyle=fieldGrids[id];g.fillRect(0,0,W,H);
}
function garnish(y,c,step,offset,w=1){
 g.beginPath();
 for(let x=offset%step-step;x<W+step;x+=step){
  g.moveTo(x,y);g.lineTo(x-((x-offset)/step%4===0?15:7),y+9)
 }
 stroke(c,w)
}

function pulseMark(x,y,w,c=D){
  if(kit.images.auxiliary)return fitImage(g,kit.images.auxiliary.img,x,y,w,w*571/1902);
  pivot(x,y,0,w/1902,()=>{g.translate(-991,-394);waveMark.forEach((path,i)=>{g.fillStyle=i%3===2?R:c;g.fill(path)})})
}
function tinyArrow(x,y,r,ang,c){
 pivot(x,y,ang,r,()=>{g.beginPath();g.moveTo(0,0);g.lineTo(-.62,-1);g.lineTo(.62,-1);g.closePath();g.fillStyle=c;g.fill()})
}
function teamLockup(x,y,c,sc=1){
  pivot(x,y,0,sc,()=>{
    crestAt(0,0,83,[c,c,R]);
    g.save();g.transform(1,0,-.22,1,0,0);
    type('SHIRANAMI',74,2,42,c,2.1,'left','Arial Black, Arial');
    g.restore();
    type('GRAND PRIX',69,39,17,c,12.7)
  })
}
function tickRail(x,y,w,n,c,ang=0){
 pivot(x,y,ang,1,()=>{
   rule(0,0,w,0,c,1.4);
   g.beginPath();for(let i=0;i<=n;i++){
     const q=i*w/n,l=i%10===0?15:i%5===0?9:4;
     g.moveTo(q,0);g.lineTo(q,l)
   }
   stroke(c,1.6)
 })
}
function pointer(x,y,r,angle,hue){
 pivot(x,y,angle,1,()=>{
   rule(r,0,r+47,0,hue,1.5);
   marker(r+48,0,6,hue)
 })
}


// Pit wall / T06. The traces below read the same samples as the three lines on Maki's page.
function sector(u){
 const x0=1232,y0=700,dx=3.23,k=1.38;
 const chartY=(j,i)=>y0+(first.cfg.laps[j][i]-110)*k;
 const x=x0+(32+80*s(.332,.668,u))*dx,at=(x-x0)/dx|0;
 const strokes=[D,'#155491',R];
 for(let i=0;i<7;i++)rule(1178,676+42*i,1870,676+42*i,'#0c4e622b');
 for(let i=0;i<17;i++)rule(1184+i*42,676,1184+i*42,928,'#0c586125');
 for(const j of [0,2,1]){
   g.beginPath();
   for(let i=0;i<=193;i++)g.lineTo(x0+dx*i,chartY(j,i));
   stroke(strokes[j],j===1?4.4:2.35);
 }
 rule(x,671,x,928,D,1.6);
 tinyArrow(x,675,15,0,D);
 for(let i=0;i<3;i++){
  const y=mix(chartY(i,at),chartY(i,at+1),(x-x0)/dx-at);
  disk(x,y,6.7,strokes[i]);disk(x,y,2.8,P)
 }
 const q=x0+dx*72,r=chartY(1,72);
 arc(q,r,43,'#165696',2.4,2+u,8+u);arc(q-2,r,46,'#165696',1,4.4,7.68);
 rule(q+31,r-31,1578,757,D,1.7);rule(1578,757,1634,757,D,1.7);
 type('L 02',1585,746,18,D,1.1,'left','Consolas');
 for(let i=0;i<3;i++){
   const xx=1617+83*i;
   fill(strokes[i],xx,694,20,3.6);type('0'+(i+1),xx+30,702,19,K,2.1,'left','Consolas')
 }
 tickRail(1431,934,423,60,D);
 type('FL   /   WHEEL SPEED',1854,996,21,K,3.2,'right','Consolas');
}
function soundField(u,centerX,centerY){
  const r=467+18*(u-.5);
  for(let i=0;i<7;i++)arc(centerX,centerY,r-144+i*36,'#15566a',i===2?3:1.1,.13,6.32);
  arc(centerX,centerY,r-13,'#104354',48);
  speedTicks(centerX,centerY,r+20,200,u*.87,26,'#4ba3a5',C);
  arc(centerX,centerY,r-26,Verm,8,.11-u,1.75-u);
  arc(centerX,centerY,r-26,C,6,-4.34-u,-2.14-u);
  for(let m=0;m<5;m++){
    let a=(m/5+u*.44)*T;
    pointer(centerX,centerY,r-8,a,m===3?Verm:'#68d5dd')
  }
  for(let i=0;i<31;i++){
    const phase=(i*.318247+u*(1.32+.17*(i%4)))%1;
    const x=1590-2220*phase,y=-430+(i*359%1514)+x*.6;
    const len=(i%7?92:230)*(.55+phase*.45);
    g.globalAlpha=sin(PI*phase)**2*.55;
    rule(x,y,x+len,y+len*.6,[C,'#027c9a',P,Verm][i%4],i%6?1.3:3.6)
  }
  g.globalAlpha=1;
}
function instrument(u){
 const f=u-.5,enter=1-s(.134,.413,u),exit=s(.595,.891,u);
 const x=509-118*f+302*enter-376*exit,y=533+77*f-246*enter+248*exit;
 const split=1513+89*f-35*enter+110*exit;
 const scale=1.562-.115*f+.3*enter+.17*exit;
 const hue=g.createRadialGradient(420,550,60,530,530,760);
 hue.addColorStop(0,'#165568');hue.addColorStop(.67,'#0d3447');hue.addColorStop(1,'#081927');
 fill(hue);drafting(true);
 g.save();
 g.beginPath();g.rect(0,0,W,979);g.clip();
 soundField(u,470+40*f,537-67*f);
 const fog=g.createRadialGradient(208,58,152,208,58,247);
 fog.addColorStop(0,'#0a2435f7');fog.addColorStop(1,'#0a243500');fill(fog,0,0,462,320);
 g.restore();
 // Green enamel, the mirrored 45-degree measuring scale and its registration marks.
 const screen=g.createLinearGradient(860,1080,1820,0);
 screen.addColorStop(0,kit.changed?C:'#66cfc4');screen.addColorStop(.68,kit.changed?C:'#98e6d8');screen.addColorStop(1,kit.changed?C:'#a4efe2');
 bar(-60,split+60,screen);
 inside(slash(-62,split),()=>{
   drafting(false);
   arc(1453,465,576,'#459a9c77',1.7);arc(1453,465,548,'#45818a44',1.6);
   speedTicks(1453,465,569,178,.73*u,15,'#377b893d','#07455680');
   g.save();g.beginPath();g.rect(0,0,W,575);g.clip();
   for(let j=0;j<5;j++)bar(split-177-j*29,12,j===0?K:'#2263753b');
   bar(split-188,3,R);
   g.restore();
   teamLockup(1452,103,K,1);
   reg(1871,44,14,K);
   rule(945,189,1851,189,'#125166',1.6);reg(1147,189,6,D);
   type('SAEKI',1008,136,28,K,11,'left','Arial Black,Arial');
   for(let j=0;j<3;j++)pivot(1003+j*24,86,PI/4,1,()=>fill([R,K,K][j],0,-5,17,9));
   const numX=1190+67*f+81*enter-26*exit,numY=224+20*f,sz=1.92-.083*f;
   number(numX-62,numY+47,sz,'#08495566',P,1.5);
   number(numX-11,numY+13,sz,P,P);
   number(numX,numY,sz,K,D);
   sector(u)
 });
 bar(split,13,K);bar(split+13,28,P);bar(split+43,7,Verm);bar(split+58,2,C);
 pivot(W-split-13,0,PI*.25,1,()=>{
    for(let i=-1;i<111;i++){
      let t=i*14+u*210%14;
      fill(D,t,0,i%5?1.15:2.1,i%5?7:14)
    }
 });
 // The earpiece is the same 37 hardware as on the bench, drawn at drafting scale.
 pivot(x,y,-.065+.135*f,scale,()=>{
   if(kit.insert(g,0,-12,577,580,u))return;
   g.save();g.globalAlpha=.79;g.drawImage(sepia,-293,-310,600,607);
   g.globalAlpha=.78;g.drawImage(arctic,-305,-313,600,607);g.restore();
   g.drawImage(withDecals(gear),-300,-315,600,607);
   const ang=-.6+u*2;
   arc(-86,59,139,'#afeadd',.72,ang+.26,ang+1.15);
   arc(-86,59,139,Verm,2.5,ang+2.66,ang+3.54);
   arc(-86,59,146,'#64b4c6',.85,ang+2.48,ang+3.84);
   disk(-86+139*cos(ang+2.66),59+139*sin(ang+2.66),3,P);
 });
 reg(43,41,12,C);reg(44,1038,12,C);
 fill(C,77,76,68,11);fill(Verm,150,76,17,11);
 type('PIT WALL',187,92,26,P,4.6,'left','Arial Black,Arial');
 type('T06',76,142,27,C,2.9,'left','Consolas');rule(151,118,151,144,C,1.75);
 type('BROOKLANDS',173,139,19,P,3.2);
 tickRail(73,166,178,30,'#81cbcc');
 for(let j=0;j<3;j++)for(let i=0;i<8;i++)if((i+j)%2===0)fill(i<4?C:P,74+i*14,929+j*14,14.3,14.3);
 const mx=x+204*scale,my=y+97*scale;
 const bx=945-91*f;
 rule(mx,my+28,bx,797,C,1.4);rule(bx,797,bx+129,797,C,1.4);marker(bx,797,5.2,C);
 type('CH  37',bx+18,779,25,P,3.6,'left','Consolas');
 rule(73,991,1243,991,'#69c7c3',1.45);
 type('SILVERSTONE',78,1037,25,P,6.3,'left','Arial Black,Arial');
 for(let i=0;i<22;i++){
   let v=sin(i*.67+u*19);
   fill(i%7?i%4?'#329396':C:Verm,445+i*19,1019-4*v,10,12+8*v)
 }
 type('08 JUL 2023   /   Q2',1240,1034,22,C,2.6,'right','Consolas');
 duoRaceDetails(g,kit,'headset',C);
 grain()
}

function radioWave(u,drift){
 const x=960,y=540;
 // TEAM RADIO reads as a waveform even at a single paused frame.
 for(let i=-74;i<=74;i++){
   const d=i*12,side=Math.sign(i),l=abs(d),v=i*.19+u*11;
   const peak=(z,w)=>Math.exp(-(((l-z)/w)**2));
   const amp=(43+145*peak(552+drift*side,78)+57*peak(420,54)+85*peak(743-130*u,126)+78*peak(838,38))*s(900,825,l);
   const h=4+amp*(.39+.61*pow(.5+.5*cos(v+.33*side),2))*(.72+.28*sin(i*1.925+u*22));
   const main=side<0?leftWave:rightWave,offset=8*sin(v*.29);
   const center=y+offset;
   fill(main,x+d-2.4,center-h,4.8,h*2);
   if(i%3===0){
    fill(side<0?rightWave:leftWave,x+d-2.4,center-h-12,4.8,4);
    fill(side<0?rightWave:leftWave,x+d-2.4,center+h+7,4.8,4)
   }
 }
 for(let n=0;n<3;n++){
  g.beginPath();
  for(let j=60;j<=W-60;j+=4){
   const v=(j-x)*.014,T0=u*14-n*.45,o=sin(v+T0)+.43*sin(2.28*v-T0*.73);
   const r=sin(v*.19+u*3)*.29+.67,Y=y+o*(82-13*n)*r*s(900,799,abs(j-x));
   if(j===60)g.moveTo(j,Y);else g.lineTo(j,Y)
  }
  stroke(['#42c6be',P,K][n],[5.5,2.4,1.3][n])
 }
}
// The radio starts on the 37 earcup, then aligns with the central registration marks.
function polarOrigin(u){
 const k=1-s(.075,.373,u),b=kit.scene(1);return {cx:960+((b.prop?946:b.fxX)-960)*k,cy:540+((b.prop?854:b.fxY)-540)*k}
}
function paperGrid(){
 fill(kit.changed?P:'#ece8dc');
 drafting(false);
 g.beginPath();
 for(let i=0;i<=W;i+=32){g.moveTo(i,0);g.lineTo(i,H)}
 for(let j=0;j<=H;j+=32){g.moveTo(0,j);g.lineTo(W,j)}
 stroke('#084b5916',.82);
 for(let i=0;i<2;i++){
  pivot(i?W:0,i?H:0,i?PI:0,1,()=>{
   fill(K,0,0,23,H);
   fill(D,23,0,9,358);fill(R,23,728,9,352);
   for(let j=0;j<17;j++){
     const y=27+64*j;
     disk(24,y,11,K);disk(27,y-1,7,'#436068');disk(27,y,5.5,N);
     rule(0,y,28,y,K,8);rule(0,y-1,28,y,'#889b97',2.5)
   }
  })
 }
 for(const [x,y] of [[69,62],[1851,62],[69,1018],[1851,1018]])reg(x,y,13,D);
 tickRail(90,118,1740,160,D);tickRail(1830,962,1740,160,D,PI);
 fill(R,112,76,74,13);fill(D,191,76,24,13);
 type('TEAM RADIO',239,93,25,D,5.7,'left','Arial Black,Arial');
 type('MAKI   /   SAEKI',1812,91,23,K,4,'right','Arial Black,Arial');
 for(let i=0;i<14;i++)fill(i<4?R:D,1626+i*13,106,8,9);
 type('SHIRANAMI    /    37',112,1013,22,K,4.3,'left','Arial Black,Arial');
 type('SILVERSTONE    •    GBR',1650,1013,23,D,4.2,'right','Arial Black,Arial');
 duoRaceDetails(g,kit,'radio',D);
 pulseMark(1743,991,125);
}
function badge(u){
 const f=u-.472,jump=1-s(.065,.418,u),lift=s(.575,.85,u);
 const {cx,cy}=polarOrigin(u),k=.988+.20*jump-.11*lift-.064*f;
 paperGrid();
 for(let i=0;i<4;i++){
   const radius=417+i*112+246*f;
   arc(cx,cy,radius,'#1d687b59',1.45,.61-f*.34+i*.76,4.33-f*.34+i*.76);
   arc(cx,cy,radius+4,'#c72e2a80',1.3,4.45+i*.86-f,4.78+i*.86-f)
 }
 radioWave(u,37*sin(u*11));
 // A pair of moving playheads marks the two sides of the exchange.
 for(let i=0;i<2;i++){
   const x=i?1480+802*f:302+683*f, c=i?rightWave:leftWave;
   rule(x,307,x,773,c,1.45);
   tinyArrow(x,305,14,0,c);
   disk(x,540,7,c);disk(x,540,3,P);
   for(let j=0;j<5;j++)fill(c,x-11,756+j*4,j%2?7:13,1.25);
   type(i?'TX':'RX',x,289,19,c,2,'center','Consolas');
 }
 pivot(cx,cy,0,k,()=>{
   disk(0,0,396,P);arc(0,0,395,D,2);
   arc(0,0,405,R,2.4,-.25+f*4,1.64+f*4);
   arc(0,0,404,D,4,2.46+f*4,4.6+f*4);
   arc(0,0,389,D,1.4);
   speedTicks(0,0,380,180,1.03*f,19,'#698687',D);
   arc(0,0,348,D,1.3);
   for(let i=0;i<4;i++){
     const v=PI*.25+PI/2*i;
     pointer(0,0,372,v,i%2?'#25959a':R);
   }
   arc(0,0,314,K,53);
   arc(0,0,314,D,48,PI/2,3*PI/2);
   for(const j of [0,PI]){
     arc(0,0,314,j?D:R,47,f*2.6-.76+j,f*2.6+.83+j);
     arc(0,0,314,j?'#40acb1':C,10,f*2.6+.9+j,f*2.6+1.36+j);
     pivot(0,0,j+f*2.6,1,()=>{
       for(let n=-4;n<=4;n++)pivot(0,0,n*PI/32,1,()=>fill(P,294+n*n*.33,-1,n%2?12:23,2.25));
       marker(314,0,12,P);
     })
   }
   for(const n of [-1,1])pivot(0,0,n*PI/2+f*2.6,1,()=>{
     for(let j=-3;j<=3;j++)pivot(0,0,j*PI/16,1,()=>fill(P,296,-1.6,j===0?37:22,3.1))
   });
   disk(0,0,285,P);arc(0,0,269,D,1.7);
   tinyArrow(0,-347,19,0,R);tinyArrow(0,347,19,PI,D);
   for(let j of [-1,1]){
     fill(K,j*225-7,-7,14,14);fill(R,j*199-4,-4,8,8)
   }
   crestAt(0,0,326+36*jump-12*lift,[D,D,R])
 });
 grain()
}

function bolts(u,x,y,hue,alpha){
 if(alpha<=.001)return;
 g.save();g.globalAlpha=alpha;
 for(let i=0;i<14;i++){
  const r=16+u*(67+13*(i%4)),k=i*T/14+.12,L=r+11+(i%3)*21;
  rule(x+cos(k)*r,y+sin(k)*r,x+cos(k)*L,y+sin(k)*L,i%3?hue:P,i%4?1.9:4);
 }
 for(let j=0;j<2;j++)pivot(x,y,PI*.25-.22+.54*u+j*.42,1,()=>{
  const r=22+(j?70:102)*u;g.lineWidth=j?2:4;g.strokeStyle=j?R:hue;g.strokeRect(-r,-r,2*r,2*r)
 });
 g.restore()
}
function registerCut(at,direction,u){
 // Cyan leading blade, dark hairline, timing punches and 45-degree print echoes.
 const d=direction;
 bar(at-4,8,P);bar(at+(d<0?-42:5),37,C);
 bar(at+(d<0?8:-30),22,Verm);bar(at+(d<0?-57:51),6,K);
 bar(at+(d<0?-73:71),2,A);
 for(let i=0;i<39;i++){
  const y=(i*33+(-d*u*802)%33+33)%1287-90,x=W-at+y-d*25;
  const len=i%5===0?22:10;rule(x+len*.5,y-len*.5,x-len*.5,y+len*.5,D,i%5===0?3:1.6)
 }
}
function clipBlue(path,scene,t){inside(path,()=>scene.drawAt(t,true))}
function passHeadset(u,t){
 // The leading and trailing shutters never share unmasked character artwork.
 const entering=u<.50,seq=entering?first:last;
 const pos=entering?mix(-484,3120,pass(.07,.434,u)):mix(-135,3464,pass(.56,.955,u));
 if(entering&&pos<3020||!entering&&pos>-20){
  seq.drawAt(t);
  const a=entering?pos:pos-402;
  if(a+402>=0&&a<=3000)clipBlue(slash(a,a+402),seq,t)
 }
 if(entering?pos>=3010:pos<=-10)instrument(u);
 else if(entering?pos>0:pos<3000)inside(entering?slash(-10,pos):slash(pos,3010),()=>instrument(u));
 if(pos>-476&&pos<3470){
  registerCut(pos,entering?1:-1,u);
  const b=pos+402*(entering?1:-1);
  bar(b-3,6,C);bar(b+18,7,R);
  for(let i=0;i<6;i++){
    const y=104+i*160+40*sin(u*12+i),d=entering?1:-1;
    g.save();g.beginPath();g.rect(0,y,W,3+i%3*4);g.clip();
    bar(b-(d<0?96:2),98,i%2?C:K);g.restore()
  }
 }
 if(u<.36)bolts(s(.015,.32,u),...(kit.replaced(0)?[kit.scene(0).fxX,kit.scene(0).fxY]:kit.coord(0,first.facePoint(530,292))),C,s(.01,.13,u)*s(.36,.17,u));
 if(u>.73)bolts(s(.73,.99,u),948,854,C,s(.73,.84,u)*s(1,.84,u))
}
function returnRadio(u,t){
 if(u<.5){
   const e=pass(.065,.468,u),r=1450*e,env=s(.0,.105,u);
   const {cx:x,cy:y}=polarOrigin(u);
   if(e<.88){
    last.drawAt(t);
    const m=new Path2D();m.arc(x,y,r+185*env,0,T);
    if(env>.01)clipBlue(m,last,t);
   }
   if(r>=1215)badge(u);
   else if(r>0){
     const disc=new Path2D();disc.arc(x,y,r,0,T);inside(disc,()=>badge(u))
   }
   if(env>.002&&r<1290){
    arc(x,y,r+5,C,10*env);arc(x,y,r+27,R,22*env);
    arc(x,y,r+45,P,3*env);
    arc(x,y,r+185*env,C,6*env);arc(x,y,r+196*env,R,2*env);
    if(r>54){g.save();g.globalAlpha=s(54,144,r);speedTicks(x,y,r+79,120,u*.88,20,C,P);g.restore()}
   }
   if(u<.25)bolts(s(0,.25,u),x,y,C,s(0,.075,u)*s(.25,.095,u))
 }else{
   const reach=pass(.545,.966,u),h=2110*reach;
   if(h<1508)badge(u);
   if(h>0){
     if(h>1900)first.drawAt(t);
     else{
      const slit=slash(1500-h,1500+h);
      inside(slit,()=>first.drawAt(t));
      const size=min(h,340);
      let twin=slash(1500-h,1500-h+size);twin.addPath(slash(1500+h-size,1500+h));clipBlue(twin,first,t);
     }
     g.save();g.globalAlpha=s(0,58,h);
     registerCut(1500-h,1,u);registerCut(1500+h,-1,u);
     for(let sign of [-1,1])bar(1500+sign*(h-min(h,340))-3,6,C);
     g.restore()
   }
 }
}

let gear,sepia,arctic,withDecals;
async function prepare(){
 [gear,withDecals]=await Promise.all([bitmap('headset',headsetSrc),duoPrepareDecals(kit,headsetSrc),first.prepare(),last.prepare()]);
 const tint=c=>{
  const v=Object.assign(document.createElement('canvas'),{width:1908,height:1930}),k=v.getContext('2d');
  k.drawImage(gear,0,0,1908,1930);k.globalCompositeOperation='source-in';k.fillStyle=c;k.fillRect(0,0,1908,1930);return v
 };
 sepia=tint('#b42331');arctic=tint('#29a3a9');pool.clear()
}
function drawAt(seconds,wire=false){
 signalOn=kit.particles && kit.project.signal;
 const palette=kit.project.colors;[P,K,R,C,D]=kit.changed ? palette : original;[leftWave,rightWave]=kit.project.wave?[R,D]:[D,R];
 if(wire){(seconds<15?first:last).drawAt(seconds%15,true);return}
 const clock=(seconds%30+30)%30,t=clock%15,scene=clock<15?first:last;
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,V.width,V.height);
 const len=kit.project.cut[clock<15?0:1];
 const u=cutTime(len===1.8?t-startCut:(t-14.98+len)*1.8/len,clock<15);
 if(u<=0){scene.drawAt(t);return}
 if(u>=1){(clock<15?last:first).drawAt(t);return}
 g.save();g.setTransform(V.width/W,0,0,V.height/H,0,0);
 if(clock<15)passHeadset(u,t);else returnRadio(u,t);
 g.restore()
}


return {prepare,drawAt,first,last};
}

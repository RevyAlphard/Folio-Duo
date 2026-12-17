// Blank project · Pit wall. Two passes share the original motion clock,
// telemetry coordinates and overlay choreography. All plates here are drawn
// from paths. Only the project's inputs can introduce lettering or badges.
function layoutSceneM(canvas,kit,index){
 const V=canvas,ctx=V.getContext('2d',{alpha:false});
 let signalOn=false;
 const cfg={
 speed:[
  388.58,390.84,393.77,390.21,392.38,392.93,389.88,387.37,385.75,385.5,387.37,389.04,386.87,387.81,388.28,389,387.64,386.9,384.78,383.29,384.4,383.59,382.58,382.35,
  386.67,385.07,382.1,382.92,379.95,382.17,382.75,379.73,381.95,381.88,383.24,380.62,381.82,380.79,381.07,379.41,377.29,379.51,377.73,377.81,380.42,380.22,381.1,379.02,
  376.95,378.06,376.04,375.89,375.72,376.84,378.58,377.58,378.91,378.3,375.28,377.37,373.65,376.09,372.92,373.09,376.98,375.67,374.34,378.2,373.11,374.41,373.81,372.17,
  371.49,371.51,369.9,371.88,371.29,369.2,370.03,367.07,368.29,367.17,364.85,364.15,364.99,364.53,365.02,366.2,364.38,361.51,362.92,359.49,361.4,360.05,361.42,360.4,
  362.11,361.22,363.61,361.25,358.74,358.98,359.82,358.59,358.83,356.07,357.98,360.41,360.31,358.1,359.05,357.33,356.32,357.96,354.28,355.54,357.42,358.15,357.22,355.98,
  355.79,356.91,355.69,354.37,353.09,355.31,356.01,354.65,355.26,358.8,355.3,355.51,355.91,353.53,352.14,353.99,353.31,355.77,356.51,358.64,358.18,357.36,354.49,357.88,
  355.17,353.79,354.34,351.39,354.99,354.69,352.66,353.39,352.79,349.61,348.59,348.48,349.44,351.78,350.82,349.35,351.02,350.44,350.07,347.49,347.38,346.77,347.12,344.78,
  347.3,350.93,347.5,348.23,348.52,349.74,350.72,348.5,348.83,349.69,348.11,348.15,348.85,348.77,352.78,353.12,348.52,350.88,350.89,348.56,354.68,358.18,360.91,364.41,
  365.5,370.26,373.37,373.34,375.02,380.56,380.65,383.1,390.51,392.23,397.87,400.56,403.37,404.29,407.62,408.54,411.04,414.77,420.72,422.84,426.36,431.24,436.47,436.77,
  442.18,445.88,447.71,452.89,459.96,461.38,467.32,472.41,474.7,479.68,478.67,483.91,487.98,487.37,491.36,495.82,501.7,500.48,502.84,503.1,500.67,503.78,498.52,498.12,
  492.52,490.32,488.96,485.97,480.65,482.92,480.09,476.68,476.7,470.37,469.02,474.78,473.23,476.94,480.34,480.33,481.98,481.65,482.33,484.99,482.28,485.2,484.39,486.99,
  489.19,491.36,491.18,490.21,491.67,488.09,492.6,491.93,492.27,495.68,494.85,497.59,497.96,497.65,499.49,502.81,501.04,501.25,502.44,505.75,506.49,506.35,510.09,508.03,
  508.74,510.93,512.16,510.09,510.14,514.56,514.61,515.35,517.92,517.11,515.4,518.19,517.3,517.02,516.42,515.93,519.46,520.4,519.2,520.44,519.79,520,518.37,518.41,
  518.49,518.64,518.99,518.43,521.34,521.47,519.32,520.61,519.02,519.29,518.78,519.31,521.72,522.63,519.88,522.21,521.55,523.24,522.13,522.9,519.77,521.5,520.29,520.1,
  522.07,520.88,522.76,521.01,523.27,519.66,520.62,519.54,521.18,519.57,518.9,520.93,522.51,520.7,522.38,517.05,515.78,517.94,516.21,513.23,514.26,516.17,513.36,517.12,
  512.08,514.5,513.83,511.15,508.13,510.06,506.83,507.5,508.66,509.91,508.8,507.57,506.74,506.08,505,503.67,501.16,500.38,503.48,501.33,502.12,503.73,500.1,500.77,
  497.55,496.34,497.04,495.87,496.27,497.88,496.57,493.75,496.09,491.1,489.67,489.33,489.08,487.59,486.73,486.73,487.12,485.2,485.44,483.5,483.31,480.67,478.41,479.64,
  476.56,479.39,478.87,477.22,479.43,477.82,472.54,473.68,470.47,469.02,471.47,468.91,470.77,470.13,467.59,469.31,467.54,463.05,461.99,459.5,459.88,458.78,458.22,458.29,
  460.08,457.88,458.06,455.62,450.59,452.36,449.1,447.27,446.17,446.01,445.11,447.33,445.41,441.55,442.51,439.62,435.39,436.61,434.95,434.35,436.15,434.69,435.3,433.12,
  430.38,428.13,427.04,423.58,422.79,422.95,423.81,421.26,419.87,419.19,418.47,414.37,415.11,414.94,412.1,410.6,411.8],
 brake:[
  731.59,732.69,732.96,732.24,732.9,732.43,731.11,731.53,732.22,729.9,731.73,732.63,732.88,732.71,733.73,733.73,732.03,732.71,732.65,731.09,731.53,732.6,732.94,731.23,
  733.32,732.13,732.39,731.93,731.64,731.67,730.32,730.82,730.97,731.62,731.58,733.32,732.5,733.08,730.95,731.74,731.98,730.37,732.23,732.98,733.02,732.84,731.39,733.61,
  733.03,732.04,731.72,731.98,730.54,731.55,731.92,732.2,732.88,731.33,732.67,732.16,731.08,732.19,731.65,730.2,733.41,732.8,732.17,732.58,731.54,733.24,731.05,730.74,
  731.15,732.19,732.5,732.63,731.67,732.95,732.49,732.93,732.08,731.88,731.58,730.3,730.71,730.78,732.41,733.99,733.6,733.3,733.34,731.8,732.26,731.37,730.52,732.77,
  732.23,732.99,733.75,732.41,732.9,731.21,731.61,730.8,731.14,732.38,731.82,733.64,731.3,732.83,733.28,731.95,731.54,732.06,729.92,732.21,732.35,731.46,732.15,731.34,
  732.83,731.91,730.48,731.65,730.23,730.25,730.81,732.67,731.9,731.13,731.32,732.2,731.55,729.52,731.08,729.63,728.83,730.42,731.82,730.31,731.48,729.87,728.97,729.65,
  727.97,726.47,724.44,725.01,725.23,724.27,722.94,721.92,720.37,718.81,717.47,717.41,715.22,717.4,710.65,706.37,703.22,697.66,693.17,687.25,681.85,675.08,671.73,665.42,
  662.11,658.26,653.11,646.56,642.85,636.81,630.62,626.37,620.86,617.19,609.86,606.02,602.98,599.7,594.99,594.85,590.54,588.63,585.43,582.77,579.22,578.2,576.02,575.75,
  576.45,574.76,575.17,572.97,571.8,570.56,569.82,571.02,573.86,574.64,579.1,579,581.59,581.77,583.74,587.69,591.66,596.57,603.07,610.16,614.28,621.85,626.86,631.8,
  633.38,635.15,638.18,640.62,639.48,640.07,640.82,642.15,642.35,642.88,641.17,639.3,639.94,639.74,640.43,637.74,636.57,635.68,634.85,632.93,632.36,632.26,630.87,631.6,
  632.47,635.44,634.07,634.14,635.38,636.4,635.58,637.22,639.2,639.02,640.51,641.67,642.53,642.95,645.43,645.64,648.16,648.95,648.43,649.35,651.42,651.41,654.73,657.29,
  657.42,661.93,663.69,665.44,665.5,666.26,669.29,669.95,673.75,674.94,678.52,678.52,681.84,682.92,686.15,687.59,688.82,689.63,690.81,692.07,695.04,697.86,698.63,700.33,
  700.93,700.54,702.71,702.14,702.07,706.06,704.8,707.47,708.45,709.01,710.16,710.14,710.29,712.16,711.35,713,715.06,714.35,717.18,717.4,718.21,717.9,717.34,717.16,
  717.75,718.84,718.44,721.54,721.11,721.53,722.26,723.87,722.28,723.11,723.29,724.9,726.23,726.45,728.81,729.42,730.44,730.47,730.66,730.2,729.73,730.28,729.51,729.45,
  730.86,729.53,732.08,732.21,731.32,730.87,730.51,728.81,730.38,729.18,731.41,732.49,732.92,732.76,733.73,732.92,732.05,732.16,731.32,730.85,730.93,732.13,732.23,733.03,
  734.12,734.51,733.06,732.36,733.42,731.21,730.89,732.02,731.42,734.56,734.16,734.28,733.36,733.4,730.88,732.09,731.65,733.17,732.95,732.42,733.07,734.93,733.08,732.92,
  732.44,732.76,730.55,731.07,731.51,731.84,733.37,731.9,734.08,733.4,732.39,732.48,731.85,731.3,731.96,732.93,731.89,733.89,732.98,731.86,732.13,732.1,731.13,730.68,
  731.4,732.72,732.96,732.61,733.56,733.76,733.42,731.82,731.99,732.22,731.7,730.89,732.21,733.03,734.06,732.34,733.47,732.6,732.46,730.97,730.73,730.92,732.38,731.55,
  732.58,732.15,732.77,732.97,732.89,730.73,731,730.55,731.75,732.64,733.68,732.42,733.33,732.88,732.45,731.96,730.31,732.34,730.7,731.07,733.61,733.15,734.14,731.87,
  731.98,731.96,730.33,731.74,730.43,732.39,732.7,733.14,732.69,732.6,732.93,732,732.58,731.05,729.83,730.33,731.55],
 laps:[[
  116.96,117.29,117.38,116.43,116.03,116.93,115.49,114.62,114.17,115.46,115.18,115.67,115.12,113.44,114.79,112.72,114.03,115.34,115.42,114.79,113.75,114.82,115.51,114.52,
  116.97,117.22,116.67,115.15,115.24,116.7,117.06,118.53,118.29,118.27,116.27,116.55,117.76,118.15,119.41,121.2,120.57,121.88,120.78,123.14,123.62,124.98,126.41,126.17,
  128,127.74,129.83,131.78,134.03,134.42,135.24,135.47,138.36,138.9,140.61,142.33,144.53,145.76,145.56,147.75,147.55,150.12,152.68,154.07,153.6,155.28,156.94,157.63,
  160.37,162.15,163.21,164.57,165.75,165.54,168.48,168.8,172.07,172.77,173.52,173.44,174.93,177.2,178.39,179.48,180.42,181.2,181.88,183.73,184.72,187.58,188.52,190.68,
  190.72,191.97,192.81,194.68,195.67,198.05,197.66,199.83,199.97,200.7,202.69,204.12,205.76,206.89,207.76,207.73,209.31,209.98,211.47,211.67,212.21,211.58,213.45,213.11,
  213.88,214.63,216.7,216.74,216.94,216.18,216.62,217.76,219.29,220.65,221.11,220.99,220.85,221.12,220.77,221.08,220.9,221,220.64,220.41,220.26,219.17,220.54,220.22,
  220.19,218.36,218.67,218.19,217.76,218.12,219.29,217.7,217.69,217.1,216.25,215.15,216.04,217.16,215.58,214.23,214.24,213.02,211.82,213.03,211.51,211.96,210.62,209.01,
  209.54,208.59,208.33,208.15,208.44,207.03,206.18,205.31,204.52,204.31,204.55,204.48,202.94,202.44,201.73,201.06,201.84,200.45,199.59,197.94,198.14,197.27,196.46,196.19,
  196.59,196.97,195.51,194.85,192.64,193.63,192.45,193.82,192.68,190.71,189.69,189.46,189.61,189.19,188.47,188.99,186.62,186.1,185.12,185.05,185.36,184.82,183.85,183.33,
  182.66,180.87,180.72,181.86,181.44,179.62,179.18,178.38,178.07,177.6,176.9,177.58,175.94,175.73,174.55,174.72,174.12],
[
  117.9,119.16,118.06,119.37,118.93,117.93,118.32,117.63,116.85,118.32,118.85,117.19,118.12,115.92,117.16,117.09,116.73,116.93,118.4,117.44,117.09,118.37,118.21,118.85,
  119.75,120.06,119.98,119.99,118.43,119.77,119.88,121.41,120.44,122.27,121.18,121.15,121.59,122.27,124.16,125.16,125.83,128.13,128.42,129.93,132.85,134.82,136.44,136.97,
  139.46,141.41,144.63,146.84,150.28,154,156.75,159.01,161.39,165.5,170.7,175.56,180.13,182.49,186.65,190.87,194.33,201.64,207.29,212.75,213.42,215.69,215.57,216.62,
  215.52,214.38,211.97,206.55,203.22,198.21,195.55,191.45,187.53,182.84,178.49,178.68,179.54,180.94,181.76,183.42,184.08,185.31,186.61,188.01,190.41,192.37,193.15,195.98,
  196.15,197.38,197.36,200.63,201.64,204.84,206.17,207.06,207.81,209.09,211.34,213.58,213.17,214.33,213.74,213.82,215.84,215.77,216.95,217.52,219.39,218.72,217.93,219.13,
  218.9,219.78,221.93,221.46,223.01,221.72,222.37,223.49,224.5,225.74,225.38,226.64,224.63,225.97,223.97,226.01,225.59,225.18,224.73,224.36,223.83,222.88,224.78,224.74,
  223.98,222.54,222.69,222.55,221.56,222.59,223.05,222.33,222.36,220.58,220.25,221.2,220.57,221.95,221.49,220.35,219.92,219.3,218.81,219.3,218.37,216.91,216.13,215.57,
  214.76,213.93,213.96,213.98,212.54,210.63,209.69,208.35,209.53,209.3,208.26,206.68,206.24,205.98,204.34,204.76,205.19,203.76,203.42,202.61,200.98,200.98,200.7,200.7,
  199.88,200.14,198.56,197.84,196.41,196.09,196.5,196.88,195.77,194.67,192.28,193.4,192.1,192.71,192.65,191.91,189.08,188.8,187.79,187.39,187.78,187.74,187.23,185.38,
  184.91,184.75,183.31,183.08,183.04,182.57,182.35,180.77,179.73,180.3,178.74,179.35,179.08,177.26,176.53,176.86,175.94],
[
  110.01,110.38,111.18,112.24,111.72,110.29,110.04,109.92,109.15,109.74,110.58,110.5,109.83,109.47,110.12,108.74,109.96,110.38,111.34,110.27,109.82,110.71,111.72,111.17,
  112.98,111.85,112.42,111.56,111.76,111.58,112.88,112.77,114.2,113.93,112.4,112.57,113.08,113.36,115.88,118.99,121.04,122.99,125.72,128.17,132.37,134.26,137.74,139.1,
  143.63,148.25,153.48,156.65,161.9,167.37,170.37,175.29,178.34,183.25,187.78,193.14,197.57,202.29,207.85,215.58,221.47,228.32,234.35,242.02,247.69,250.52,251.7,253.45,
  253.05,250.7,249.07,244.83,242.68,239.1,235.3,229.2,224.48,218.93,213.06,208.48,204.92,200.28,197.83,194.6,192.86,194.21,193.72,195.22,196.88,198.63,200.02,201.27,
  200.19,201.27,202.93,203.21,204.74,206.58,207.15,208.22,208.18,208.77,209.73,211.24,213.63,213.91,214.24,214.29,215.3,217.51,219.01,219.87,220.79,221.01,221.66,221.61,
  223.76,224.61,226.69,227.48,227.61,228.39,228.45,229.73,230.96,232.44,232.99,233.94,233.69,232.57,232.39,232.92,232.71,232.87,231.37,231.33,230.8,231.64,231.45,230.72,
  232.02,229.77,230.61,228.69,229.57,229.49,230.65,228.44,228.8,227.78,227.94,227.82,227.93,226.8,228.05,226.83,225.38,226.14,226.03,225.72,226.31,224.79,224.56,224.68,
  224.18,223.95,223.4,222.86,221.95,220,218.41,218.21,218.2,216.73,217.39,215.91,216.13,212.77,213.56,212.58,211.82,211.97,211.58,210.22,208.59,207.12,206.14,206.72,
  206.51,204.82,204.61,203.69,202.56,201.68,200.19,201.52,199.12,198.69,197.05,197.08,196.14,196.07,194.47,193.33,192.29,191.05,190.33,189.59,190.4,189.76,188.38,186.77,
  185.86,184.97,185.28,184.71,184.05,182.62,182.52,180.08,180.29,180.25,179.08,178.94,177.97,177.41,174.44,174.25,173.96]],
 motion:{}
 };
function wrapPhase(p) {
  return ((p % 1) + 1) % 1;
}

function clamp(v, a = 0, b = 1) {
  return Math.max(a, Math.min(b, v));
}

function easeOutExpo(t) {
  t = clamp(t, 0, 1);
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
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
const TAU=2*Math.PI,PI=Math.PI,{sin,cos,abs,exp,max,min,sqrt}=Math,fract=x=>x-Math.floor(x);
const ss=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const gate=(t,a,b,c,d)=>ss(a,b,t)*(1-ss(c,d,t));
const bell=(t,c,s)=>Math.exp(-(((t-c)/s)**2));
const reply=t=>gate(t,1.82,2.025,3.88,4.14);
const voiceAt=t=>min(1,.83*bell(t,2.14,.095)+.58*bell(t,2.39,.075)+bell(t,2.67,.148)+.82*bell(t,3.16,.095)+.65*bell(t,3.44,.109));
const rxAt=t=>.80*bell(t,.49,.11)+.65*bell(t,.61,.06)+.94*bell(t,1.13,.13)+.42*bell(t,1.3,.07);
const taps=t=>reply(t)+.044*gate(t,2.01,2.05,2.06,2.15);
const W=1920,H=1080,A=Object.create(null);
const blank=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
let ice='#9AF5E8',sea='#3dbab9',scarlet='#fa5248',paper='#f1ebde',carbon='#0b1c2b',white='#f1fffe',blue='#6ad9ff';
 let dust,grain,glyphs,petrol;
function haze(color){
 const c=blank(100,100),g=c.getContext('2d'),v=g.createRadialGradient(50,50,0,50,50,50);
 v.addColorStop(0,color);v.addColorStop(.2,color+'77');v.addColorStop(.6,color+'20');v.addColorStop(1,color+'00');
 g.fillStyle=v;g.fillRect(0,0,100,100);return c
}
async function prepare(){
 const m=blank(256,256),g=m.getContext('2d'),a=g.createImageData(256,256);let seed=4037;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 for(let i=0;i<a.data.length;i+=4){const col=rnd()<.5?0:255;a.data[i]=a.data[i+1]=a.data[i+2]=col;a.data[i+3]=Math.round(rnd()*6)}
 g.putImageData(a,0,0);grain=ctx.createPattern(m,'repeat');
 dust=Array.from({length:45},(_,j)=>[rnd()*2048,rnd()*1260,rnd(),(j%3)+1]);
 glyphs=Array.from({length:125},(_,i)=>{let h=1+(.18+Math.pow(rnd(),1.45))*(15*bell(i,13,6)+11*bell(i,27,4)+21*bell(i,65,8)+6*bell(i,76,11)+12*bell(i,103,4)+8*bell(i,116,5));return [h,.64+.5*rnd()]});
 }
const box=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
function line(g,x,y,X,Y,c,w=1){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function ring(g,x,y,r,c,w=1,a=0,b=TAU){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()}
function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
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
 function facePoint(x,y){
  if(index)return [500+.786*(x-561),603+.786*(y-701)];
  const a=-10.25*PI/180;
  return [515+.85*((x-627)*cos(a)-(y-627)*sin(a)),575+.85*((x-627)*sin(a)+(y-627)*cos(a))]
 }

 // Cache only nonverbal plates, at output resolution and shared across A/B.
 const pool=layoutSceneM.pool||(layoutSceneM.pool=new WeakMap());
 if(!pool.has(kit))pool.set(kit,{plates:new Map(),palette:''});
 const cache=pool.get(kit),ratio=V.width/W;
 const plans={
  base:[0,0,W,H,foundation],plot:[0,110,990,672,plot],
  pen:[1500,774,420,230,pen],note:[1180,700,740,380,book],
  ptt:[640,900,612,180,controller],gear:[795,585,450,456,headphones],
  time:[0,854,502,226,display]
 };
 function plate(g,key,dx=0,dy=0){
  const b=key.endsWith('X'),name=b?key.slice(0,-1):key,plan=plans[name];
  if(!plan){
   if(!kit.project.text.title.trim())return;
   g.save();g.translate(dx,dy);duoLayoutWord(g,kit,'m',b,name);g.restore();return
  }
  const [x,y,w,h,paint]=plan;
  const colors=kit.project.colors.join('');
  if(cache.palette!==colors){cache.palette=colors;cache.plates.clear()}
  let sheet=cache.plates.get(key);
  if(!sheet){
   sheet=blank(Math.ceil(w*ratio),Math.ceil(h*ratio));
   const ink=sheet.getContext('2d');ink.scale(sheet.width/w,sheet.height/h);
   ink.translate(-x,-y);paint(ink,b);cache.plates.set(key,sheet)
  }
  g.drawImage(sheet,x+dx,y+dy,w,h)
 }
 function ramp(g,x,y,X,Y,colors){
  const gradient=g.createLinearGradient(x,y,X,Y);
  colors.forEach((v,i)=>gradient.addColorStop(i/(colors.length-1),v));return gradient
 }
 function paintPath(g,d,c,w=0){
  const p=new Path2D(d);
  if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
  else{g.fillStyle=c;g.fill(p)}
 }
 function rc(g,x,y,w,h,r,c,t,sw=1){
  g.beginPath();g.roundRect(x,y,w,h,r);
  if(c){g.fillStyle=c;g.fill()}
  if(t){g.strokeStyle=t;g.lineWidth=sw;g.stroke()}
 }
 function stripe(g,x,w,color,h=1080){
  g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w+h,h);g.lineTo(x+h,h);g.closePath();g.fillStyle=color;g.fill()
 }
 function foundation(g,b){
  const M=b?'#35b6ce':ice,S='#92afba',P=b?'#36b6c8':paper;
  box(g,0,0,W,H,ramp(g,125,0,1780,H,b?['#0a1b28','#0b243a','#071422']:[carbon,'#17212b',carbon]));
  stripe(g,-1280,1942,ramp(g,0,H,1130,-10,b?['#051423','#0f354d','#081d2f']:['#082733',petrol,'#092430']));
  if(!b)stripe(g,-1280,1942,ramp(g,165,H,1300,255,['#0b242f00','#18506744','#28798aa5']));
  stripe(g,-1120,1134,'#020d1936');stripe(g,-1200,637,carbon+'68');
  for(let y=1;y<H;y+=5){line(g,0,y,W,y,'#dce8da09',.65);line(g,0,y+2,W,y+2,'#01061b1d',.65)}
  for(let x=0;x<=W;x+=120){
   line(g,x,0,x,H,S+'16',1);
   for(let y=60;y<H;y+=120){line(g,x+56,y,x+64,y,S+'35');line(g,x+60,y-4,x+60,y+4,S+'35')}
  }
  for(let y=0;y<=H;y+=120)line(g,0,y,W,y,S+'16');
  for(const [x,w,color,h] of [
    [468,75,'#0f61705f'],[466,2,M+'66'],[543,29,'#09222e'],[572,6,S+'b3'],
    [592,10,'#64bfbc'],[606,2,P+'cf'],[613,49,P],[665,10,petrol],[680,2,M],[703,3,petrol],
    [714,11,M+'66',330],[730,3,'#64cfc960',314],[744,1.5,'#64cfc971',330],
    [-848,184,'#0c2b38'],[-667,5,M+'a8'],[-647,12,P],[-627,4,'#64cfc9'],[-616,26,'#0b1923'],
    [-582,2,S+'cc'],[-515,2,S+'7a'],[-494,2,S+'80'],[-490,8,petrol+'b0',997]
   ])stripe(g,x,w,color,h);
  for(const [x,w,a] of [[475,64,'29'],[-566,34,'47']]){
   for(let y=-60;y<1110;y+=4.5)line(g,x+y,y,x+y+w/2,y-w/2,M+a,1.25)
  }
  g.save();g.translate(619,0);g.rotate(PI/4);
  for(let i=0;i<70;i++)line(g,8+i*10,0,8+i*10,i%10===0?15:i%5===0?10:5,carbon,1.5);
  g.restore();g.save();g.clip(new Path2D('M0 118H622L1158 654V896H302L0 594Z'));
  for(let x=0;x<1180;x+=20)line(g,x,0,x,H,M+(x%100?'15':'2f'),x%100?.9:1.6);
  for(let y=100;y<900;y+=20)line(g,0,y,1160,y,M+(y%100?'15':'2f'),y%100?.9:1.6);
  box(g,424,119,67,671,M+'0f');box(g,464,119,3,672,M+'09');
  for(let i=0;i<9;i++)line(g,465,150+i*80,471,150+i*80,M+'8d');
  line(g,467,122,467,804,paper+'93',1.3);
  for(let i=0;i<80;i++)line(g,67+i*10,780,67+i*10,780+(i%10===0?17:i%5===0?10:5),M+'92');
  line(g,67,780,962,780,M+'99');
  for(let i=0;i<34;i++)line(g,58,141+i*20,58+(i%5===0?15:5),141+i*20,M+'78');
  for(let i=0;i<25;i++)line(g,561+i*6,546,561+i*6,551,M+'8d');
  g.restore()
 }
 function drawNumber(g){
  const number=kit.project.text.number;
  g.save();g.translate(161,177);g.scale(1.68,1.68);
  const ink=(dx,dy,c,w)=>duoNumber(g,number,dx-39.5,dy,382.5,203,c,w);
  ink(0,0,'#06354659');ink(0,0,'#52a8af29');
  g.save();g.beginPath();
  for(let i=0;i<203;i+=4)g.rect(-48,i,400,1.25);
  g.clip();ink(0,0,ice+'36');g.restore();
  ink(-6,5,ice+'4a',.6);ink(0,0,'#83c8c6ad',1);
  g.restore()
 }
 function curve(g,v,origin,step,c,w,offset=0,mul=1){
  g.beginPath();g.lineJoin='round';
  for(let j=0;j<v.length;j++)g.lineTo(origin+step*j,v[j]*mul+offset);
  g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 function plot(g){
  g.save();g.clip(new Path2D('M0 147H682L1071 536V800H207L0 588Z'));
  for(const [v,col] of [[cfg.speed,ice],[cfg.brake,'#87c5ed']]){
   g.setLineDash([8,5]);curve(g,v,-2,2,paper+'df',1.6,-7);g.setLineDash([]);
   curve(g,v,-2,2,col+'1b',11);curve(g,v,-2,2,col,2.97);
   const y=plotVals(v,467);
   ring(g,467,y,11,ice,1.6);dot(g,467,y,4,paper);ring(g,467,y,19,ice+'91');
   line(g,450,y,484,y,ice);line(g,467,y-17,467,y+17,ice)
  }
  for(let i=0;i<45;i++){
   const x=i*19,y=plotVals(cfg.speed,x);
   line(g,x,y-1,x,y+4,ice,1.2)
  }
  paintPath(g,'M0 537H282L296 528H338L352 537H414',ice+'99',1.15);
  for(let i=0;i<12;i++)line(g,78+i*23,538,78+i*23,543,ice+'a5');
  g.restore();paintPath(g,'M458 121h18l-9 13Z M458 776h18l-9 -13Z',ice);
  paintPath(g,'M480 491L541 430H618',ice,1.1);
  box(g,65,288,5,16,ice);box(g,65,566,5,16,blue)
 }
 function badge(g,key,x,y,w,h){
  const image=kit.images[key]?.img;if(image)fitImage(g,image,x,y,w,h)
 }
 function brand(g,b){
  const v=kit.project.text,sub=b?'#b1f9f2':ice,main=b?sub:paper;
  const label=(k,rect,...args)=>duoText(g,rect,v[k],...args);
  badge(g,'logo',1541.5,84,73,82);badge(g,'corporate',1369.5,73.5,69,36);badge(g,'auxiliary',1756,602,172,56);
  label('team',[1594,47,1859,89],1598,81,37,paper,1.7,'black',900,'left',-13);
  label('teamLine',[1594,91,1859,126],1599,114,16,ice,10.18,'black',900);
  for(let i=0;i<31;i++)box(g,1146+i*4.3,55,[1.3,3.5,2,1.5,.6][(i*3+i%3)%5],18,i===17?sub:'#92afbac8');
  const code=Array.from(v.surname.trim()).slice(0,3).join(' '),number=Array.from(v.number.trim()).join(' ');
  duoText(g,[1143,82,1190,101],code,1146,95,12.5,'#92afba',1.2);
  duoText(g,[1206,82,1250,101],number,1210,95,12.5,'#92afba',1.2);
  if(code&&number)line(g,1194,96,1198,86,'#92afba',1.2);
  label('project',[1152,164,1426,200],1158,192,23.5,main,10,'sans',850);
  label('local',[1494,150,1850,204],1843,192,33,main,6.4,'jp',800,'right');
  label('surname',[1149,411,1500,482],1156,468,54,sub,17,'black',900);
  label('role',[1510,431,1846,482],1841,464,22.5,main,3.55,'sans',700,'right');
  duoCountryMargin(g,v.country,false);
  duoMakiDate(g,v,b?main:'#92afba');
  label('grandPrix',[1465,515,1662,553],1563.5,539,15.5,b?main:'#d5ded8',1.8,'mono',700,'center');
  label('track',[1666,512,1845,555],1839,539,16.5,b?main:'#d5ded8',4.5,'sans',700,'right');
  label('quote',[1438,642,1849,694],1843,677,30,paper,1.15,'mono',600,'right');
  line(g,1217,500,1840,500,'#92afbac7',1.5);line(g,1710,500,1840,500,sub,4);
  for(let i=0;i<16;i++)line(g,1875,202+i*20,1875+(i%5?6:15),202+i*20,'#92afba96',1.25);
  box(g,1872,379,8,7,sub)
 }

 function book(g,b){
  g.translate(1241,821);g.rotate(-5.7*PI/180);
  const base=b?'#102a3a':'#553e2a',rim=b?ice:'#c5a56e',ink=b?ice:'#0c5768';
  rc(g,-23,-12,837,509,14,'#06121bad');
  rc(g,-13,-14,837,509,15,'#28292c',rim,3);
  rc(g,-4,-9,837,509,13,base,rim,1.3);
  for(let i=0;i<5;i++)rc(g,i*2,-1+2*i,820,485-2*i,6,b?carbon:'#a59882',b?ice+'85':'#e1d1b5');
  const fill=b?carbon:ramp(g,0,0,245,420,['#dfdacf',paper,'#dfddd4','#cfcebe']);
  paintPath(g,'M2 20Q3 10 9 10L140 6L282 8L365 5L532 6L737 2L814 4V490H5Z',fill);
  for(let x=10;x<810;x+=10)line(g,x,14,x,416,ink+(x%40?'27':'44'),x%40?.57:1);
  for(let y=20;y<410;y+=10)line(g,10,y,812,y,ink+(y%40?'27':'44'),y%40?.57:1);
  box(g,0,17,42,460,ramp(g,0,0,42,0,['#16161d8c','#5a40332a','#160c1300']));
  box(g,378,5,33,435,ramp(g,378,0,412,0,['#584d3f00','#2e292316','#fffcee46','#f9f5e800']));
  line(g,54,12,54,430,scarlet+'89');
  for(let j=0;j<11;j++){
   const y=37+j*36;
   dot(g,26,y,5.5,'#353234');ring(g,26,y,5.5,rim,1.6);
   line(g,-3,y+1,26,y+1,'#161825',6);line(g,-2,y-.8,25,y-.8,'#a0a3a1',2);
   line(g,1,y-1,18,y-1,'#f0dbbc')
  }
  line(g,75,77,725,77,ink,1.3);line(g,77,100,77,312,ink);line(g,77,283,710,283,ink);
  for(let j=0;j<22;j++)line(g,82+j*28,283,82+j*28,289,ink+'a9',.9);
  const colors=b?[paper,ice,scarlet]:[carbon,'#165a97','#c72e2a'];
  for(const j of [0,2,1]){
   curve(g,cfg.laps[j],78,3,colors[j],j===1?3.2:2.5);
   line(g,445+69*j,52,468+69*j,51,colors[j],3)
  }
  paintPath(g,'M326 152 C289 161 274 230 306 230 C343 229 362 147 320 152 M314 154Q343 140 346 163',colors[2],2.2);
  paintPath(g,'M215 102Q209 139 279 141Q302 140 313 160L309 146M313 160L300 155',colors[1],2.1)
 }
 function pen(g,b){
  g.translate(1576,976);g.rotate(-18.7*PI/180);g.scale(.9,.9);
  const gold=b?ice:ramp(g,0,-17,0,17,['#6D4327','#F9C657','#fff7da','#bc7130','#4c2720','#edb451','#8d5226']);
  const shaft=b?carbon:ramp(g,0,-18,0,18,['#0d111c','#414957','#303845','#171a23','#0c1018','#222832','#0a101a']);
  const tip='M0 0L71 -16H91V16H71Z';
  rc(g,6,1,417,24,12,'#28190f44');
  paintPath(g,tip,gold);paintPath(g,tip,b?ice:'#332124',1.5);
  for(let i=0;i<4;i++)line(g,68+i*3,-15,68+i*3,15,'#523321',.9);
  rc(g,79,-17,388,34,6,shaft,b?ice:'#0b0d17',1.35);
  rc(g,84,-16,6,32,2,gold);rc(g,296,-18,8,36,2,gold);
  line(g,91,-11,288,-11,b?ice:'#e2dac7aa',1.2);
  line(g,92,-8,249,-8,b?ice+'74':'#61636b',1.2);
  line(g,102,13,291,13,'#58535a',.68);
  rc(g,327,-23,113,6,3,gold,'#0b0d17');
  rc(g,369,-9,41,9,4,'#1d5da9',white,.6);rc(g,410,-9,39,9,4,scarlet,white,.6)
 }
 function controller(g,b){
  g.transform(1,-.035,-.15,1,729,944);
  const shell=b?carbon:ramp(g,0,0,10,190,['#51606d','#2f3d4f','#161c26']);
  rc(g,-13,2,508,224,6,'#06121bc0');
  rc(g,0,0,478,222,6,shell,b?ice:'#8595a2',1.7);
  line(g,0,4,473,4,b?ice:'#cbd3cf',2);
  for(const [x,y] of [[22,18],[458,18],[22,125],[458,125]]){
   dot(g,x,y,5,'#030814');ring(g,x,y,5,'#617181',1.5);line(g,x-2,y-2,x+2,y+2,'#92afba');line(g,x+2,y-2,x-2,y+2,'#92afba')
  }
  for(let j=0;j<4;j++){
   const x=84+j*67,w=j===3?84:46;
   const glass=b?petrol:ramp(g,0,84,0,113,j===3?['#f8f3d9','#e5dbb6','#c5ab7d']:['#86ebdc','#40b9b7','#0c767b']);
   rc(g,x-5,81,w+10,46,5,'#060b12',b?ice:'#627280');
   rc(g,x,84,w,33,4,glass,b?ice:paper,1.1);rc(g,x+3,87,w-6,27,2,null,b?ice:'#12364577');
   line(g,x+6,86,x+w-5,86,white,1.2);
   box(g,x+w*.36,99,w*.28,2,carbon)
  }
  for(let j=0;j<3;j++)box(g,216+j*12,60,7,5,j===2?sea:ice);
  line(g,317,61,364,61,'#92afba');
  g.translate(411,94);dot(g,0,4,25,'#111622');ring(g,0,4,25,'#6d7888');
  dot(g,0,-4,22,'#222c38');ring(g,0,-4,22,'#92afba');ring(g,0,-4,18,'#070f16',2);
  line(g,5,-8,16,-12,paper,2.7);
  for(let j=0;j<24;j++){line(g,0,-25,0,-22,'#718391',1.25);g.rotate(TAU/24)}
 }
 function display(g,b){
  g.transform(1,.0524,-.216,1,0,889.6);
  rc(g,-38,0,496,210,9,'#0a111a',b?blue:'#637586',4);
  rc(g,-25,13,464,185,6,b?'#0a2436':'#172838','#435866',1.2);
  for(let i=0;i<3;i++)box(g,378+i*13,56,11,10.5,i===2?'#ffbd21':ice);
  for(let j=0;j<6;j++)line(g,-20,49+23*j,429,49+23*j,'#3a5668',1.1);
  for(let i=0;i<4;i++)line(g,75+91*i,71,75+91*i,168,'#3a5668');
  for(let j=0;j<3;j++){
   const y=106+j*23,color=[ice,blue,'#eeb265'][j];
   box(g,32,y,28,4,color);
   for(let i=0;i<4;i++){
    box(g,84+i*90,y,73,5,'#304357');box(g,84+i*90,y,35+32*sin(i*4+j*2),5,color)
   }
  }
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)if((i+j)%2===0)box(g,293+i*6,24+j*6,6,6,paper);
  box(g,22,57,45,8,paper);box(g,86,57,130,8,ice);
  for(let i=0;i<7;i++)line(g,239+i*9,29,239+i*9,38,ice,3.5)
 }
 function headphones(g,b){
  // Draw the ear cups, suspension and cable in the original recording rig's frame.
  const rim=b?ice:'#b8a58a',dark=b?'#0a1b27':'#080c15';
  const metal=b?petrol:ramp(g,864,713,1098,907,['#335966','#c6b594','#3d525c','#e9dec3','#475663']);
  const band='M899 789C879 611 1059 569 1096 789';
  g.lineCap='round';g.lineJoin='round';
  for(const [width,c] of [[69,dark],[65,rim],[62,'#141920'],[52,metal],[48,dark],[25,'#272933']])paintPath(g,band,c,width);
  for(let j=0;j<46;j++){
   const a=j/45*PI;
   line(g,993-95*cos(a),755-107*sin(a),993-109*cos(a),755-121*sin(a),j%2?'#766e7326':'#090d1e42',2)
  }
  for(const sign of [-1,1]){
   g.save();g.translate(sign<0?891:1092,sign<0?759:753);g.rotate(sign<0?.09:-.25);
   rc(g,-18,-41,36,91,10,metal,dark,2);
   for(const x of [-10,0,10])rc(g,x-2,-30,4,50,2,dark,rim,.8);
   rc(g,-30,-56,60,30,7,'#151c28',rim,1.75);
   dot(g,0,33,7,dark);ring(g,0,33,6,rim,2);line(g,-3,34,3,32,white,1.4);
   g.restore()
  }
  for(let i=0;i<2;i++){
   const x=i?953:1056,y=i?859:847;
   g.save();g.translate(x,y);g.rotate(i?-.25:.28);g.scale(.84,1);
   const cover=b?carbon:ramp(g,-92,-95,98,114,['#6c9ba4','#065766','#052936','#112436']);
   dot(g,0,0,109,dark);ring(g,0,0,108,rim,2.7);
   ring(g,0,0,90,'#313039',28);
   for(let j=0;j<96;j++){
    line(g,80,0,102,1,j%3===0?'#c1b5b946':'#03060e5f',j%2?1.7:.75);g.rotate(TAU/96)
   }
   dot(g,0,0,80,i?cover:dark);
   ring(g,0,0,80,metal,4);ring(g,0,0,73,'#071a23',7);ring(g,0,0,68,b?blue:'#9ac1c7',1.2);
   for(let j=0;j<6;j++){dot(g,0,-76,4.5,metal);dot(g,0,-76,2,dark);g.rotate(TAU/6)}
   if(i){
    ring(g,0,0,47,ice+'43',2.2,.2,4.9);
    ring(g,0,0,60,'#d6f5f9ad',2.7,3.67,4.63)
   }
   g.restore()
  }
  const wire='M982 913C987 973 952 944 879 960S876 1013 951 991Q999 979 1048 982';
  paintPath(g,wire,metal,16);paintPath(g,wire,dark,14);paintPath(g,wire,'#464755',7);
  // Each winding turns around the tangent to the returning signal cord.
  for(let i=0;i<32;i++){
   const a=1.13+i*.132;
   g.save();g.translate(908+73*cos(a),978+23*sin(a)-7*cos(a));g.rotate(Math.atan2(23*cos(a)+7*sin(a),-73*sin(a)));
   const h=15-5*cos(a);
   const coil=b?petrol:ramp(g,-5,-h,6,8,['#171723','#a4a3ae','#424452','#080d15']);
   rc(g,-6,-h,12,2*h,5,coil,b?ice:'#050811',1.3);
   line(g,-3,-h+3,1,-h+2,b?ice:'#d9d3cb',.85);
   g.restore()
  }
  g.save();g.translate(1053,978);g.rotate(-.15);
  rc(g,-36,-14,74,28,8,b?petrol:ramp(g,0,-14,0,14,[rim,'#57566a','#e6cc9f','#3d373d','#0e111b']),dark,2);
  for(let j=-26;j<19;j+=4)line(g,j,-12,j,12,'#141b258e');
  dot(g,35,0,16,rim);dot(g,35,0,13,dark);
  for(let i=0;i<5;i++)dot(g,35+7*cos(i*TAU/5),7*sin(i*TAU/5),2.2,b?ice:'#e4bb79');
  g.restore();
  rc(g,955,884,53,43,12,metal,dark,2);
  dot(g,977,905,14,dark);ring(g,977,905,13,rim,2.5);dot(g,977,905,5,rim);
  paintPath(g,'M993 907Q1073 941 1162 872',metal,13);
  paintPath(g,'M993 907Q1073 941 1162 872',dark,9);
  paintPath(g,'M993 903Q1073 937 1162 868','#a3a5a9',1.9);
  g.save();g.translate(1162,871);g.rotate(-.54);
  rc(g,-22,-18,62,36,16,b?carbon:ramp(g,0,-18,0,18,['#56515c','#242532',dark]),rim,2.5);
  for(let j=-6;j<32;j+=2)line(g,j,-10,j,11,'#292936',.75);
  line(g,-8,-11,25,-11,'#677382',2);g.restore()
 }



function tape(g,s){
 const {p,a,hit,X,b}=s;
 g.save();
 g.beginPath();g.moveTo(0,0);g.lineTo(630,0);g.lineTo(1520,903);g.lineTo(0,910);g.closePath();g.clip();
 if(kit.project.text.number.trim()){
  g.save();g.translate(-32*sin(a)-13*hit,7*sin(2*a));drawNumber(g);g.restore()
 }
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
 g.restore();
 g.save();g.globalAlpha=.68;line(g,65,118,590,118,ice,1.5);
 for(let j=0;j<54;j++)line(g,65+j*10,118,65+j*10,j%5?122:127,ice,1.3);
 for(const [x,y] of [[35,39],[1882,39],[36,1044]]){
  line(g,x-10,y,x+10,y,paper,1.25);line(g,x,y-10,x,y+10,paper,1.25)
 }
 g.restore();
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
 line(g,1648,583,1648,624,'#92afba90');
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
 brand(g,b);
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
  box(g,29,13,26,2,carbon);
  g.restore();
  shine(g,1033,1035,76,.23*touch+.23*amp,'red');box(g,958,996,6,5,scarlet)
 }
}
 function actor(g,s){if(kit.replaced(index))kit.actor(index,g,s.p,s.b,s.k,()=>{})}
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
 const reg=index?[1117,610,3]:[1108,715,3];
 for(const [x,y,off] of [[1022,521,1],reg,[84,483,5],[1801,151,6]]){
  g.save();g.translate(x+6*sin(a*2+off),y+5*sin(3*a+off));if(!index&&signalOn&&off===3){g.restore();continue};g.rotate(a+off);
  g.globalAlpha=.46+.28*sin(4*a+off);g.lineWidth=1.42;g.strokeStyle=ice;g.strokeRect(-4.2,-4.2,8.4,8.4);g.restore()
 }
}
 // The concentric signal dial is clear until a user uploads a mark.
 const signalDial=index?null:(()=>{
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
 const ticks=blank(148,148),bg=ticks.getContext('2d');
 bg.translate(74,74);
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
   g.drawImage(ticks,-74,-74);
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
   g.save();
   if(b){g.globalAlpha=.35;line(g,-32,0,32,0,lamp);line(g,0,-32,0,32,lamp);g.globalAlpha=1}
   shine(g,-1,0,32+power*5,.23+power*.25);
   const w=54+1.45*sin(4*a)+2.6*swell;
   badge(g,'auxiliary',0,0,w,28);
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
const pitSparks=!index?null:(()=>{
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
 if(cfg.motion.surge&&!b&&u>0&&u<1){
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
   dot(g,1092,684,3.1,white);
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
 function world(g,s){
  g.save();
  if(!kit.images['bg'+index])plate(g,'base'+s.X);
  else kit.background(index,g,s.b);
  tape(g,s);rasterMarks(g,s);
  if(!index)signalDial(g,s);
  if(kit.scene(index).prop)(index?cans:consoleDeck)(g,s);
  actor(g,s);credits(g,s);
  if(kit.scene(index).front){journal(g,s);if(index)timingScreen(g,s)}
  kit.effects(index,g,s.p,s.b,s.k);g.restore()
 }
 function receive(g,s){
  if(index){
 const t=s.t;
 if(t<=1.95||t>=3.9)return;
 const u=(t-1.95)/1.95,energy=ss(0,.12,u)*(1-ss(.47,.99,u));
 g.save();g.globalAlpha=energy;
 for(const [yy,w,col] of [[127,251,ice],[135,146,paper],[719,128,sea],[860,188,scarlet],[869,138,ice]]){
   const side=yy>690;box(g,side?W-w*energy:0,yy,w*energy,yy===135?1:3,col)
 }
 g.restore()
   return
  }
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
  g.save();band(g,x-90,133,876,314,sk);g.clip();
  if(!kit.images['bg'+index])plate(g,'baseX');else kit.background(index,g,true);
  plate(g,'plot');actor(g,tech);
 g.restore();
 g.save();g.globalAlpha=z;
 line(g,0,131,x+785,131,ice,5);line(g,0,449,x+867,449,scarlet,3);
 line(g,x+784,132,x+866,448,white,6);line(g,x+800,133,x+882,448,ice,2);g.restore();
 const right=2020-890*z,y0=749;
 g.save();band(g,right-65,y0,1010,256,79);g.clip();
 box(g,1040,730,930,320,'#071d2c');
 g.translate(right,0);
 for(let j=-4;j<34;j++)line(g,j*32,y0,j*32,1013,'#234252',.8);
 for(let j=0;j<11;j++)line(g,-120,y0+j*24,865,y0+j*24,'#214454',.71);
 [paper,ice,scarlet].forEach((c,j)=>{box(g,536+j*86,782,24,2,c);g.strokeStyle=c;g.lineWidth=j===1?3.1:2;g.beginPath();for(let i=0;i<=830;i+=3){const x=104+i*.51;g.lineTo(i,819+(inkVals(cfg.laps[j],x)-110)*1.08)}g.stroke()});
 const offset=120+510*ss(9.42,10.86,t);
 line(g,offset,806,offset,997,white,1.3);
 for(let j=0;j<3;j++){const y=819+(inkVals(cfg.laps[j],104+offset*.51)-110)*1.08;dot(g,offset,y,5,[paper,ice,scarlet][j]);dot(g,offset,y,2,carbon)}
 ring(g,377,935,39,scarlet,1.6,s.a*3,5.79+s.a*3);line(g,446,959,415,943,ice);
 g.restore();
 g.save();g.globalAlpha=z;line(g,right-64,y0,W,y0,ice,5);line(g,right+12,y0+255,W,y0+255,white,3);line(g,right-65,y0,right+14,y0+256,paper,5);line(g,right-79,y0,right,y0+256,scarlet,2);g.restore()
}
function drawAt(seconds,wire=false){
 Object.assign(cfg.motion,kit.project.motion);
  [paper,carbon,scarlet,ice,petrol]=kit.project.colors;
  sea=kit.changed?petrol:'#3dbab9';
  signalOn=kit.particles&&kit.project.signal;
  if(A.ice?.color!==ice||A.red?.color!==scarlet){
   for(const [key,color] of [['ice',ice],['red',scarlet],['white',white]])A[key]={img:haze(color),color}
  }
 const p=wrapPhase(seconds/15),a=TAU*p,t=p*15,k=computeKineticState(p);
 const burst=max(k.surge,k.splitIntensity),hit=max(burst,k.slashIntensity,k.counterIntensity);
 const s={p,a,t,k,hit,burst,tx:taps(t),amp:voiceAt(t),rx:rxAt(t),X:'',b:false},tech={...s,X:'X',b:true,burst:0};
 const z=1+(.61*k.zoomKick+.0045*(1-cos(a*2)))*kit.project.motion.camera;
 const g=ctx;
 g.setTransform(V.width/W,0,0,V.height/H,0,0);g.save();
 g.translate(960-.54*k.shakeX*kit.project.motion.camera,540+.53*k.shakeY*kit.project.motion.camera);g.scale(z,z);g.translate(-960,-540);
 if(wire)world(g,tech);else{world(g,s);if(cfg.motion.surge&&kit.particles)receive(g,s);if(t<10?cfg.motion.sweep:cfg.motion.reverse)scan(g,s,tech);if(cfg.motion.split)inset(g,s,tech)}
 g.restore();g.fillStyle=grain;g.fillRect(0,0,W,H)
}
 return {prepare,drawAt,facePoint,cfg,get grain(){return grain}}
}

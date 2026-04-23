import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Activity, Code } from 'lucide-react';
import InternalHeader from './InternalHeader';

const Visualizer = ({ setView }) => {
  const [array, setArray] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [comparing, setComparing] = useState([]); 
  const [swapping, setSwapping] = useState([]);   
  const [algo, setAlgo] = useState('bubble'); 

  const resetArray = () => {
    const newArray = Array.from({ length: 16 }, () => Math.floor(Math.random() * 80) + 20);
    setArray(newArray);
    setComparing([]);
    setSwapping([]);
  };

  useEffect(() => { resetArray(); }, []);

  // --- DELAY HELPER ---
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  // --- QUICK SORT LOGIC ---
  const quickSort = async (arr, left, right) => {
    if (left >= right) return;
    let pivotIdx = await partition(arr, left, right);
    await quickSort(arr, left, pivotIdx - 1);
    await quickSort(arr, pivotIdx + 1, right);
  };

  const partition = async (arr, left, right) => {
    let pivotValue = arr[right];
    let i = left;
    for (let j = left; j < right; j++) {
      setComparing([j, right]);
      await sleep(100);
      if (arr[j] < pivotValue) {
        setSwapping([i, j]);
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        i++;
        await sleep(100);
      }
    }
    [arr[i], arr[right]] = [arr[right], arr[i]];
    setArray([...arr]);
    return i;
  };

  // --- MERGE SORT LOGIC ---
  const mergeSortHelper = async (arr, l, r) => {
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    await mergeSortHelper(arr, l, m);
    await mergeSortHelper(arr, m + 1, r);
    await merge(arr, l, m, r);
  };

  const merge = async (arr, l, m, r) => {
    let n1 = m - l + 1;
    let n2 = r - m;
    let L = arr.slice(l, m + 1);
    let R = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;

    while (i < n1 && j < n2) {
      setComparing([l + i, m + 1 + j]);
      await sleep(100);
      if (L[i] <= R[j]) {
        arr[k] = L[i];
        i++;
      } else {
        arr[k] = R[j];
        j++;
      }
      setArray([...arr]);
      k++;
    }
    while (i < n1) { arr[k] = L[i]; i++; k++; setArray([...arr]); await sleep(50); }
    while (j < n2) { arr[k] = R[j]; j++; k++; setArray([...arr]); await sleep(50); }
  };

  const startSort = async () => {
    setSorting(true);
    let arr = [...array];
    if (algo === 'bubble') {
        // ... (insert previous bubble logic here)
    } else if (algo === 'quick') {
        await quickSort(arr, 0, arr.length - 1);
    } else if (algo === 'merge') {
        await mergeSortHelper(arr, 0, arr.length - 1);
    }
    setComparing([]);
    setSwapping([]);
    setSorting(false);
  };

  return (
    <div className="container py-5">
      <InternalHeader title="Interactive Visualizer" icon={<Activity size={30} />} setView={setView} />

      <div className="row justify-content-center">
        <div className="col-lg-12">
          <div className="card border-0 shadow-lg rounded-4 overflow-hidden bg-dark text-white">
            <div className="p-3 bg-secondary bg-opacity-25 d-flex flex-wrap gap-2 justify-content-center">
              {['bubble', 'selection', 'merge', 'quick', 'heap'].map((type) => (
                <button 
                  key={type}
                  className={`btn btn-sm rounded-pill px-3 ${algo === type ? 'btn-primary' : 'btn-outline-light'}`}
                  onClick={() => setAlgo(type)}
                  disabled={sorting}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)} Sort
                </button>
              ))}
            </div>

            <div className="card-body p-5">
              <div className="d-flex align-items-end justify-content-center gap-2 mb-5" style={{ height: '250px' }}>
                {array.map((value, idx) => {
                  let color = '#4dabf7'; 
                  if (comparing.includes(idx)) color = '#ffd43b'; 
                  if (swapping.includes(idx)) color = '#ff6b6b';  
                  return (
                    <div key={idx} className="rounded-top transition-all" style={{
                      height: `${value * 2.5}px`,
                      width: '30px',
                      backgroundColor: color,
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      fontSize: '10px',
                      paddingTop: '5px'
                    }}>{value}</div>
                  );
                })}
              </div>

              <div className="d-flex justify-content-center gap-3">
                <button className="btn btn-light rounded-pill px-4" onClick={resetArray} disabled={sorting}>
                  <RotateCcw size={18} className="me-2"/> Randomize
                </button>
                <button className="btn btn-primary rounded-pill px-5 fw-bold" onClick={startSort} disabled={sorting}>
                  <Play size={18} className="me-2"/> Run Simulation
                </button>
              </div>
            </div>
          </div>

          <div className="card mt-4 border-0 shadow-sm rounded-4 p-4 border-start border-primary border-4">
             <h5 className="fw-bold"><Code size={20}/> Complexity Analysis</h5>
             <div className="row mt-3 text-center">
                <div className="col-4 border-end"><h6>Average</h6><span className="badge bg-info">{algo === 'bubble' ? 'O(n²)' : 'O(n log n)'}</span></div>
                <div className="col-4 border-end"><h6>Best</h6><span className="badge bg-success">{algo === 'bubble' ? 'O(n)' : 'O(n log n)'}</span></div>
                <div className="col-4"><h6>Worst</h6><span className="badge bg-danger">{algo === 'bubble' ? 'O(n²)' : 'O(n²)'}</span></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizer;
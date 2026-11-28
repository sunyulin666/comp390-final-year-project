# Running the COMP390 demo locally

The Flask and Vue application demonstrates collaborative computation using
TinySMPC. Use synthetic inputs and throwaway passwords in this local coursework
demo. The application stores submitted values and demo credentials in JSON files.

## Windows PowerShell

This demo was tested with Python 3.8.10. Run the following from the repository
root. Use Git to retrieve the TinySMPC dependency.

```powershell
Set-Location .\mpc-github-upload\webapp
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt

$tinySmpcSource = Join-Path ([System.IO.Path]::GetTempPath()) ('comp390-tinysmpc-' + [guid]::NewGuid().ToString('N'))
git clone https://github.com/kennysong/tinysmpc.git $tinySmpcSource
git -C $tinySmpcSource checkout --detach 792ee3053432c5cf28a7094b7d439931ad50df99
Copy-Item -LiteralPath (Join-Path $tinySmpcSource 'tinysmpc') -Destination .\tinysmpc -Recurse

Copy-Item -LiteralPath .\data\accounts.example.json -Destination .\data\accounts.json
Copy-Item -LiteralPath .\data\activities.example.json -Destination .\data\activities.json
.\.venv\Scripts\python.exe app.py
```

Open http://127.0.0.1:5000 and register a demo account. Create a collaborative
sum activity, join it using demo accounts, and finish it to view the result.
The two data copy commands initialize an empty demo. For later runs, reuse
the JSON files and run only the final command from the webapp folder.

## Third-party code

TinySMPC by Kenny Song is retrieved separately from its upstream GitHub
repository at the commit shown above. License notices for the bundled Bootstrap,
Axios and Vue assets are in the licenses folder.

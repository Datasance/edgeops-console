import { useEffect, useState } from "react";
import ResponsiveApexChart from "@/components/ui/ResponsiveApexChart";
import { cpuUsageUnitsToCores } from "@/lib/formatting/resourceMetrics";

const ApplicationDashboard = ({ applications, title }: any) => {
  const [chartDataCpu, setChartDataCpu] = useState<any>({});
  const [chartDataMemory, setChartDataMemory] = useState<any>({});

  const convertBytesToGB = (bytes: number) => {
    return (bytes / 1024 ** 3)?.toFixed(2);
  };

  useEffect(() => {
    if (!applications || applications.length === 0) return;

    const allMicroservices = applications.flatMap((app: any) =>
      app.microservices.map((micro: any) => ({
        name: micro.name,
        appName: app.name,
        cpuUsage: micro.status.cpuUsage,
        memoryUsage: convertBytesToGB(micro.status.memoryUsage),
      })),
    );

    const microserviceNames = allMicroservices.map((m: any) => m.name);

    const uniqueMicroservices = [...new Set(microserviceNames)];

    const cpuUsageData = applications.map((app: any) => ({
      name: app.name,
      data: uniqueMicroservices.map((msName) => {
        const micro = app.microservices.find((m: any) => m.name === msName);
        return micro ? cpuUsageUnitsToCores(micro.status.cpuUsage) : null;
      }),
    }));

    const memoryUsageData = applications.map((app: any) => ({
      name: app.name,
      data: uniqueMicroservices.map((msName) => {
        const micro = app.microservices.find((m: any) => m.name === msName);
        return micro ? convertBytesToGB(micro.status.memoryUsage) : null;
      }),
    }));

    setChartDataCpu({
      cpuUsage: {
        series: cpuUsageData,
        options: {
          chart: {
            type: "bar",
            height: 350,
          },
          xaxis: {
            categories: uniqueMicroservices,
            labels: {
              formatter: (value: string) => {
                return value.length > 10
                  ? value.substring(0, 10) + "..."
                  : value;
              },
            },
          },
          yaxis: {
            title: {
              text: "CPU Usage (cores)",
            },
            labels: {
              formatter: (val: number) => Number(val).toFixed(2),
            },
          },
          tooltip: {
            x: {
              formatter: (val: string) => val,
            },
            y: {
              formatter: (val: number) => `${Number(val).toFixed(2)} cores`,
            },
          },
          title: {
            text: "CPU Usage per Microservice (cores)",
            align: "left",
          },
        },
      },
    });
    setChartDataMemory({
      memoryUsage: {
        series: memoryUsageData,
        options: {
          chart: {
            type: "bar",
            height: 350,
          },
          xaxis: {
            categories: uniqueMicroservices,
            labels: {
              formatter: (value: string) => {
                return value.length > 10
                  ? value.substring(0, 10) + "..."
                  : value;
              },
            },
          },
          tooltip: {
            x: {
              formatter: (val: string) => val,
            },
          },
          title: {
            text: "Memory Usage per Microservice (GB)",
            align: "left",
          },
        },
      },
    });
  }, [applications]);

  if (applications && applications.length === 0) return <div>Loading...</div>;

  if (!chartDataCpu.cpuUsage || !chartDataMemory.memoryUsage)
    return <div>Loading charts...</div>;

  return (
    <div className="bg-ds-surface p-6 rounded-xl">
      <h1 className="text-3xl font-bold text-ds-text mb-6 text-start">
        {`${applications?.length} ${title}${applications?.length > 1 ? "s" : ""}`}
      </h1>

      <div className="flex flex-col md:flex-row justify-between gap-6">
        <div id="cpu-usage-chart" className="w-full md:basis-1/2">
          <ResponsiveApexChart
            options={chartDataCpu.cpuUsage.options}
            series={chartDataCpu.cpuUsage.series}
            type="bar"
            height={200}
          />
        </div>

        <div id="memory-usage-chart" className="w-full md:basis-1/2">
          <ResponsiveApexChart
            options={chartDataMemory.memoryUsage.options}
            series={chartDataMemory.memoryUsage.series}
            type="bar"
            height={200}
          />
        </div>
      </div>
    </div>
  );
};

export default ApplicationDashboard;

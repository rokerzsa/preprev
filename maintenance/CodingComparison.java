import java.util.*;

// Compile beside the unmodified Java example extracted from 06.02.
class CodingComparison extends CodingChecks {
    static long reference(int[] duration,int[][] edges) {
        long[] times = new long[duration.length];
        int count=0;
        boolean[] done=new boolean[duration.length];
        long result=0;
        while(count<duration.length){
            boolean progress=false;
            for(int v=0;v<duration.length;v++)if(!done[v]){
                long best=0;
                boolean ok=true;
                for(int[] edge:edges)if(edge[1]==v){
                    if(!done[edge[0]]) {ok=false;break;}
                    best=Math.max(best,times[edge[0]]);
                }
                if(ok){
                    times[v]=best+duration[v];done[v]=true;
                    result=Math.max(result,times[v]);count++;progress=true;
                }
            }
            if(!progress)return -1;
        }
        return result;
    }
    public static void main(String[] args){
        Random rnd=new Random(723);
        for(int t=0;t<2000;t++){
            List<Event> data=new ArrayList<>();
            int n=rnd.nextInt(12);
            for(int i=0;i<n;i++){
                Event e=new Event(rnd.nextInt(4),rnd.nextInt(17)-8,i);
                data.add(e);
                if(rnd.nextBoolean())data.add(e);
            }
            Collections.shuffle(data,rnd);
            int k=1+rnd.nextInt(5),w=rnd.nextInt(7);
            Set<Integer> want=new HashSet<>();
            for(var e:data){
                Set<Integer> ids=new HashSet<>();
                for(var f:data)if(e.user()==f.user()&&0<=(long)e.time()-f.time()&&(long)e.time()-f.time()<=w)ids.add(f.id());
                if(ids.size()>=k)want.add(e.user());
            }
            check(want.equals(alerts(data,k,w)));
            int[] d=rnd.ints(n,0,12).toArray();
            var edges=new ArrayList<int[]>();
            for(int i=0;i<n;i++)for(int j=0;j<n;j++)
                if(rnd.nextInt(9)==0)edges.add(new int[]{i,j});
            var g=edges.toArray(int[][]::new);
            check(finish(d,g)==reference(d,g));
            int[][] a=new int[rnd.nextInt(8)][];
            for(int i=0;i<a.length;i++)a[i]=rnd.ints(rnd.nextInt(9),-5,7).sorted().distinct().toArray();
            int limit=rnd.nextInt(12);
            check(first(a,limit).equals(Arrays.stream(a).flatMapToInt(Arrays::stream).distinct().sorted().limit(limit).boxed().toList()));
        }
        System.out.println("6000 differential checks passed");
    }
}
